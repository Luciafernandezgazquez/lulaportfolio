import { useText, format } from '../../i18n/index.js'
import { useEffect, useRef, useState } from 'react'

// Shows one image at a time and crossfades to the next on a fixed interval, looping.
// All images stay mounted; the next one is decoded before the fade starts.
export default function CrossfadeSlideshow({ title, images, interval = 3000, className = '' }) {
  const t = useText().slideshow
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const elements = useRef([])
  const count = images.length
  const playing = !paused && !reduced

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!playing) return
    let cancelled = false
    const next = (index + 1) % count
    const timer = window.setTimeout(async () => {
      try {
        await elements.current[next].decode()
        if (!cancelled) setIndex(next)
      } catch {
        if (!cancelled) setPaused(true)
      }
    }, interval)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [index, playing, count, interval])

  function move(direction) {
    setIndex(current => (current + direction + count) % count)
  }

  return <div className={`crossfade-slideshow ${className}`} role="group" aria-roledescription="carousel" aria-label={title}>
    {images.map((image, i) => <img key={image.src} src={image.src} alt={image.alt} draggable="false"
      aria-hidden={i !== index} data-active={i === index} ref={element => { elements.current[i] = element }} />)}
    <div className="crossfade-controls">
      <button type="button" onClick={() => move(-1)} aria-label={t.previousImage}>←</button>
      {!reduced && <button type="button" onClick={() => setPaused(value => !value)}>
        {paused ? t.resume : t.pause}
      </button>}
      <button type="button" onClick={() => move(1)} aria-label={t.nextImage}>→</button>
    </div>
    <span className="crossfade-status visually-hidden" aria-live={playing ? 'off' : 'polite'}>{format(t.imageStatus, { n: index + 1, total: count })} {images[index].alt}</span>
  </div>
}
