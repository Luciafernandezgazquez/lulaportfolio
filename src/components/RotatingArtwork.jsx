import { useEffect, useRef } from 'react'

export default function RotatingArtwork() {
  const artwork = useRef(null)

  useEffect(() => {
    const element = artwork.current
    const motion = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let previousAngle = null
    let target = 0
    let rotation = 0
    let frame = 0
    let lastTime = 0

    function draw(time) {
      const elapsed = Math.min(time - lastTime, 64)
      lastTime = time
      rotation += (target - rotation) * (1 - Math.exp(-elapsed / 70))
      const settled = Math.abs(target - rotation) < 0.0005
      if (settled) rotation = target
      element.style.transform = `rotate(${rotation}rad)`
      frame = settled ? 0 : requestAnimationFrame(draw)
    }

    function track(event) {
      if (event.pointerType !== 'mouse') return
      // The unrotated parent encloses the visible ink, excluding the PNG padding.
      const bounds = element.parentElement.getBoundingClientRect()
      const x = event.clientX - (bounds.left + bounds.width / 2)
      const y = event.clientY - (bounds.top + bounds.height / 2)
      if (Math.hypot(x, y) < 2) {
        previousAngle = null
        return
      }
      const angle = Math.atan2(y, x)
      if (previousAngle !== null) {
        const delta = angle - previousAngle
        target += Math.atan2(Math.sin(delta), Math.cos(delta))
        if (!frame) {
          lastTime = performance.now()
          frame = requestAnimationFrame(draw)
        }
      }
      previousAngle = angle
    }

    function resetTracking() {
      previousAngle = null
    }

    function stop() {
      window.removeEventListener('pointermove', track)
      window.removeEventListener('resize', resetTracking)
      document.documentElement.removeEventListener('pointerleave', resetTracking)
      cancelAnimationFrame(frame)
      frame = 0
      target = rotation = 0
      resetTracking()
      element.style.removeProperty('transform')
    }

    function syncMotion() {
      stop()
      if (motion.matches) {
        window.addEventListener('pointermove', track, { passive: true })
        window.addEventListener('resize', resetTracking)
        document.documentElement.addEventListener('pointerleave', resetTracking)
      }
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      motion.removeEventListener('change', syncMotion)
      stop()
    }
  }, [])

  return (
    <div className="artwork-stage">
      <div className="artwork-bounds">
        <div className="artwork-rotor" ref={artwork}>
          <img src="/images/CIRCLE_HOME.png" alt="" width="1512" height="1056" draggable="false" />
        </div>
      </div>
    </div>
  )
}
