import { useEffect, useRef, useState } from 'react'
import { fitAnywhere, fitAt, isFree, seededRandom } from './revealLayout.js'
import './PhotoReveal.css'

const STEP = 140 // pixels of cursor or scroll travel between photos
const TEXT_MARGIN = 24 // clear space around every [data-reveal-avoid] element
const DESIGN_WIDTH = 1096 // field width at which photos use their nominal 140–220 px sizes

// Reveals each photo once, in random order, where the visitor points. Photos fade in, then stay
// exactly where they appeared. Children marked data-reveal-avoid are never covered.
export default function PhotoReveal({ photos, alts = {}, label, showAllLabel, children }) {
  const root = useRef(null)
  const field = useRef(null)
  const queue = useRef([])
  const revealed = useRef([]) // photos in reveal order, each with the rectangle and area width it appeared at
  const shown = useRef([]) // rectangles currently on screen
  const lastSpawn = useRef(null)
  const [items, setItems] = useState([])
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  function space() {
    const box = field.current.getBoundingClientRect()
    const scale = Math.min(1.4, Math.max(0.45, box.width / DESIGN_WIDTH))
    const text = [...root.current.querySelectorAll('[data-reveal-avoid]')].map(element => {
      const r = element.getBoundingClientRect()
      return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height }
    })
    return { box, width: box.width, height: box.height, scale, text, placed: shown.current,
      textMargin: TEXT_MARGIN, gap: Math.max(10, 16 * scale) }
  }

  const sized = (photo, scale) => ({
    ratio: photo.ratio, width: photo.base * scale, minWidth: (photo.ratio < 1 ? 110 : 130) * scale,
  })

  // Lays the revealed photos out for the area's current size, always starting from where each one
  // first appeared, so a temporary resize never loses or permanently moves a photo. A photo that
  // would touch the text or another photo at this size is nudged; if no spot is free nearby it
  // is hidden until the area is large enough again.
  function render(current = space()) {
    const kept = []
    const next = []
    for (const photo of revealed.current) {
      const r = current.width / photo.fieldWidth
      const at = { ...current, placed: kept }
      let rect = { x: photo.origin.x * r, y: photo.origin.y * r, w: photo.origin.w * r, h: photo.origin.h * r }
      if (!isFree(rect, at)) {
        rect = fitAt(rect.x + rect.w / 2, rect.y + rect.h / 2,
          { ratio: photo.ratio, width: rect.w, minWidth: rect.w * 0.75 }, at)
      }
      if (!rect) continue
      kept.push(rect)
      next.push({ ...photo, ...rect })
    }
    shown.current = kept
    setItems(next)
  }

  function reveal(photo, rect, current) {
    queue.current = queue.current.slice(1)
    revealed.current = [...revealed.current, { ...photo, origin: rect, fieldWidth: current.width }]
    shown.current = [...shown.current, rect]
  }

  // Places the next queued photo using `find`, which returns a free rectangle or null.
  function placeNext(find, current = space()) {
    const photo = queue.current[0]
    if (!photo) return false
    const rect = find(sized(photo, current.scale), current)
    if (!rect) return false
    reveal(photo, rect, current)
    render(current)
    return true
  }

  function placeAll(random) {
    const current = space()
    while (queue.current.length) {
      const photo = queue.current[0]
      const size = sized(photo, current.scale)
      const at = { ...current, placed: shown.current }
      const rect = fitAnywhere(size, at, random) ??
        fitAnywhere({ ...size, minWidth: size.minWidth * 0.7 }, at, random, 0, current.height, 600)
      if (!rect) break
      reveal(photo, rect, current)
    }
    render(current)
  }

  // Random order and sizes, chosen once per visit. Reduced motion lays everything out at once.
  useEffect(() => {
    const random = reduced ? seededRandom(7) : Math.random
    const shuffled = photos.map(photo => ({ ...photo, key: photo.src, order: random() }))
      .sort((a, b) => a.order - b.order)
      .map(photo => ({ ...photo, base: photo.ratio < 1 ? 130 + random() * 30 : 140 + random() * 80 }))
    queue.current = shuffled
    let active = true
    if (reduced) document.fonts.ready.then(() => { if (active) placeAll(random) })
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos, reduced])

  // Preload the photos shortly before the area scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      photos.forEach(photo => { new Image().src = photo.src })
      observer.disconnect()
    }, { rootMargin: '100% 0px' })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [photos])

  // Re-lay the revealed photos whenever the area changes size.
  useEffect(() => {
    const observer = new ResizeObserver(() => { if (revealed.current.length) render() })
    observer.observe(field.current)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Without a hovering pointer, scrolling through the area reveals photos in its visible part.
  useEffect(() => {
    if (reduced || !matchMedia('(hover: none)').matches) return
    let lastY = scrollY
    let travel = 0
    function onScroll() {
      travel += Math.abs(scrollY - lastY)
      lastY = scrollY
      // A shorter step on short areas, so one pass through the area can reveal every photo.
      if (travel < Math.min(STEP, field.current.offsetHeight / (photos.length + 6))) return
      const current = space()
      const top = Math.max(0, -current.box.top)
      const bottom = Math.min(current.height, innerHeight - current.box.top)
      if (bottom - top < 80) return
      // If the visible part is full, keep the travel so the next scroll tries again.
      if (placeNext((photo, sp) => fitAnywhere(photo, sp, Math.random, top, bottom, 120), current)) travel = 0
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos, reduced])

  function pointAt(event) {
    const box = field.current.getBoundingClientRect()
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    return x >= 0 && y >= 0 && x <= box.width && y <= box.height ? { x, y } : null
  }

  function onPointerMove(event) {
    if (reduced || event.pointerType === 'touch') return
    const point = pointAt(event)
    if (!point) return
    const last = lastSpawn.current
    if (last && Math.hypot(point.x - last.x, point.y - last.y) < STEP) return
    if (placeNext((photo, current) => fitAt(point.x, point.y, photo, current))) lastSpawn.current = point
  }

  function onPointerDown(event) {
    if (reduced || event.pointerType !== 'touch') return
    const point = pointAt(event)
    if (point) placeNext((photo, current) => fitAt(point.x, point.y, photo, current))
  }

    return <div className="photo-reveal" ref={root} onPointerMove={onPointerMove} onPointerDown={onPointerDown}>
    {children}
    <div className="photo-reveal-field" ref={field} role="group" aria-label={label}>
      {items.map(photo => <img key={photo.key} className="photo-reveal-item" src={photo.src} alt={alts[photo.number] ?? ''}
        draggable="false" style={{ left: photo.x, top: photo.y, width: photo.w, height: photo.h }} />)}
    </div>
    {items.length < photos.length && !reduced && <button type="button" className="photo-reveal-all"
      onClick={() => placeAll(Math.random)}>{showAllLabel}</button>}
  </div>
}
