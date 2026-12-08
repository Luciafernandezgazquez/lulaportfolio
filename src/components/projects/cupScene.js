// Three.js scene for the Starbucks takeaway cup. Loaded on demand by Cup3D, so the library is
// only downloaded on the page that uses it. Returns a cleanup function.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Proportions of a 12 oz takeaway cup, in units of the top radius.
const R_TOP = 1
const R_BOTTOM = 0.7
const HEIGHT = 2.5
const AUTO_SPEED = 0.35 // radians per second
const DRAG_SPEED = 0.012 // radians per pixel dragged
const PAPER = '#f6f5f1'

// The side of a tapered cup unrolls into a curved band (part of an annulus), as a printed cup
// wrap does. Positions on that band are mapped log-polar, which is conformal: the artwork keeps
// its proportions everywhere, only growing slightly towards the wider rim.
const SIN_TAPER = (R_TOP - R_BOTTOM) / Math.hypot(HEIGHT, R_TOP - R_BOTTOM)
const TILES_AROUND = 2
const TILE_WIDTH = (2 * Math.PI * SIN_TAPER) / TILES_AROUND // in log-polar units
const OVERLAP = 0.86 // tiles sit closer than the artwork's width, so the pattern is dense

function cupBody() {
  const geometry = new THREE.CylinderGeometry(R_TOP, R_BOTTOM, HEIGHT, 160, 24, true)
  geometry.translate(0, HEIGHT / 2, 0)
  const position = geometry.attributes.position
  const uv = geometry.attributes.uv
  const sTop = R_TOP / SIN_TAPER
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const z = position.getZ(i)
    const r = Math.hypot(x, z)
    // CylinderGeometry's own u runs once around; reuse it so the seam vertices stay distinct.
    const theta = uv.getX(i) * 2 * Math.PI
    const phi = theta * SIN_TAPER
    const logS = Math.log(r / SIN_TAPER / sTop) // 0 at the rim, negative towards the base
    uv.setXY(i, phi / TILE_WIDTH, logS / TILE_WIDTH)
  }
  return geometry
}

// One tile wide and two rows tall, the second row offset by half a tile (a brick pattern).
function printTexture(image, renderer) {
  const cell = 1024
  const aspect = image.naturalHeight / image.naturalWidth
  const cellHeight = Math.round(cell * aspect)
  const canvas = document.createElement('canvas')
  canvas.width = cell
  canvas.height = cellHeight * 2
  const context = canvas.getContext('2d')
  context.fillStyle = PAPER
  context.fillRect(0, 0, canvas.width, canvas.height)
  const w = cell / OVERLAP
  const h = cellHeight / OVERLAP
  for (const row of [-1, 0, 1, 2]) {
    const shift = row % 2 ? cell / 2 : 0
    for (const column of [-1, 0, 1]) {
      const cx = column * cell + shift + cell / 2
      const cy = row * cellHeight + cellHeight / 2
      context.drawImage(image, cx - w / 2, cy - h / 2, w, h)
    }
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
  // v counts in tile widths; one texture repeat is two rows.
  texture.repeat.set(1, 1 / (2 * aspect))
  texture.offset.set(0, 0.35)
  return texture
}

// Black snap-on lid: recessed centre, raised drinking ring and a ridged skirt that covers the
// top half of the rolled rim.
function lidProfile() {
  const y = HEIGHT
  return [
    [0, 0.2], [0.72, 0.2], [0.75, 0.205], [0.78, 0.26], [0.8, 0.285], [0.86, 0.295], [0.95, 0.295],
    [0.99, 0.285], [1.02, 0.26], [1.03, 0.235], [1.07, 0.225],
    [1.085, 0.21], [1.085, 0.185], [1.07, 0.175], [1.085, 0.165], [1.085, 0.14], [1.07, 0.13],
    [1.085, 0.12], [1.085, 0.095], [1.07, 0.085], [1.08, 0.07], [1.08, 0.02], [1.06, 0], [1.02, 0],
  ].map(([r, h]) => new THREE.Vector2(r, y + h))
}

function contactShadow() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(40, 38, 34, 0.42)')
  gradient.addColorStop(0.45, 'rgba(40, 38, 34, 0.18)')
  gradient.addColorStop(1, 'rgba(40, 38, 34, 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, size, size)
  const texture = new THREE.CanvasTexture(canvas)
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }))
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = 0.002
  return mesh
}

export function createCupScene(container, { printSrc, onReady, onFail }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 1.05
  const canvas = renderer.domElement
  canvas.className = 'cup-3d-canvas'
  container.append(canvas)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = environment
  scene.environmentIntensity = 0.55

  // Soft key light from the upper left, as in the original mockup, plus a gentle fill.
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.1)
  keyLight.position.set(-4, 6, 5)
  const fill = new THREE.DirectionalLight(0xffffff, 0.25)
  fill.position.set(5, 2, 3)
  scene.add(keyLight, fill)

  const paper = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0 })
  const paperPlain = new THREE.MeshStandardMaterial({ color: PAPER, roughness: 0.7 })
  const plastic = new THREE.MeshStandardMaterial({ color: 0x1b1b1c, roughness: 0.42, metalness: 0, side: THREE.DoubleSide })
  const hole = new THREE.MeshStandardMaterial({ color: 0x030303, roughness: 0.9 })

  const cup = new THREE.Group()
  const body = new THREE.Mesh(cupBody(), paper)
  const base = new THREE.Mesh(new THREE.CircleGeometry(R_BOTTOM, 64), paperPlain)
  base.rotation.x = Math.PI / 2
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R_TOP + 0.012, 0.04, 16, 160), paperPlain)
  rim.rotation.x = Math.PI / 2
  rim.position.y = HEIGHT - 0.005
  const lid = new THREE.Mesh(new THREE.LatheGeometry(lidProfile(), 160), plastic)
  // Drinking opening and vent hole on the recessed top.
  const opening = new THREE.Mesh(new THREE.CircleGeometry(1, 48), hole)
  opening.rotation.x = -Math.PI / 2
  opening.scale.set(0.36, 0.16, 1)
  opening.position.set(0, HEIGHT + 0.202, 0.4)
  const vent = new THREE.Mesh(new THREE.CircleGeometry(0.03, 24), hole)
  vent.rotation.x = -Math.PI / 2
  vent.position.set(0, HEIGHT + 0.297, -0.905)
  cup.add(body, base, rim, lid, opening, vent)
  scene.add(cup, contactShadow())

  // Slightly from above, like the product shot it replaces.
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100)
  const target = new THREE.Vector3(0, HEIGHT * 0.56, 0)
  const distance = 8.6
  const elevation = THREE.MathUtils.degToRad(21)
  camera.position.set(0, target.y + distance * Math.sin(elevation), distance * Math.cos(elevation))
  camera.lookAt(target)

  function resize() {
    const { width, height } = container.getBoundingClientRect()
    if (!width || !height) return
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
  }
  resize()
  const resizer = new ResizeObserver(resize)
  resizer.observe(container)

  // Continuous slow turn; dragging spins the cup, and the spin eases back to the slow turn.
  let angle = 0.6
  let velocity = AUTO_SPEED
  let drag = null
  let visible = false
  let last = 0
  function frame(time) {
    const dt = Math.min(0.05, (time - (last || time)) / 1000)
    last = time
    if (!drag) {
      velocity += (AUTO_SPEED - velocity) * Math.min(1, dt * 1.8)
      angle += velocity * dt
    }
    cup.rotation.y = angle
    renderer.render(scene, camera)
  }
  const updateLoop = () => {
    last = 0
    renderer.setAnimationLoop(visible ? frame : null)
  }
  const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; updateLoop() })
  watcher.observe(container)

  function down(event) {
    if (event.button !== 0) return
    drag = { id: event.pointerId, x: event.clientX, time: event.timeStamp }
    velocity = 0
    canvas.setPointerCapture(event.pointerId)
    container.classList.add('is-dragging')
  }
  function move(event) {
    if (drag?.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dt = Math.max(1, event.timeStamp - drag.time) / 1000
    angle += dx * DRAG_SPEED
    velocity = Math.max(-12, Math.min(12, (dx * DRAG_SPEED) / dt))
    drag.x = event.clientX
    drag.time = event.timeStamp
  }
  function up(event) {
    if (drag?.id !== event.pointerId) return
    // A drag that stopped before release should not fling the cup.
    if (event.timeStamp - drag.time > 80) velocity = 0
    drag = null
    container.classList.remove('is-dragging')
  }
  function spinWithKeys(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    velocity = event.key === 'ArrowLeft' ? -4 : 4
  }
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  container.addEventListener('keydown', spinWithKeys)
  const lost = event => { event.preventDefault(); onFail() }
  canvas.addEventListener('webglcontextlost', lost)

  let disposed = false
  const image = new Image()
  image.decoding = 'async'
  image.onload = () => {
    if (disposed) return
    paper.map = printTexture(image, renderer)
    paper.needsUpdate = true
    renderer.render(scene, camera)
    onReady()
  }
  image.onerror = () => { if (!disposed) onFail() }
  image.src = printSrc

  return () => {
    disposed = true
    renderer.setAnimationLoop(null)
    watcher.disconnect()
    resizer.disconnect()
    container.removeEventListener('keydown', spinWithKeys)
    canvas.removeEventListener('webglcontextlost', lost)
    scene.traverse(object => {
      object.geometry?.dispose()
      const material = object.material
      if (material) { material.map?.dispose(); material.dispose() }
    })
    paper.map?.dispose()
    environment.dispose()
    pmrem.dispose()
    renderer.dispose()
    canvas.remove()
  }
}
