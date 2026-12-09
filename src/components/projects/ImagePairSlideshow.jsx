import { useText, format } from '../../i18n/index.js'
import { useEffect, useRef, useState } from 'react'

const sides = ['front', 'back']
const decodePair = pair => Promise.all(pair.map(image => image.decode()))

// Shows two related images side by side and advances both from one shared index.
// Every pair stays mounted, so a change only toggles visibility: the browser swaps
// both images in the same frame, with no reload, transition or blank frame in between.
export default function ImagePairSlideshow({ title, pairs, size, interval = 3000 }) {
  const t = useText().slideshow
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const images = useRef([])
  const count = pairs.length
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
        await decodePair(images.current[next])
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

  async function move(direction) {
    const from = index
    const next = (from + direction + count) % count
    try {
      await decodePair(images.current[next])
      setIndex(current => current === from ? next : current)
    } catch {
      setPaused(true)
    }
  }

  const current = pairs[index]
  return <div className="image-pair-slideshow" role="group" aria-roledescription="carousel" aria-label={title} tabIndex={0}
    onKeyDown={event => {
      if (event.target !== event.currentTarget) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    {sides.map((side, sideIndex) => <div key={side} className={`image-pair-frame image-pair-${side}`}>
      {pairs.map((pair, pairIndex) => <img key={pair[side].src} src={pair[side].src} alt={pair[side].alt}
        width={size.width} height={size.height} draggable="false" aria-hidden={pairIndex !== index}
        ref={image => { (images.current[pairIndex] ??= [])[sideIndex] = image }} />)}
    </div>)}
    <div className="image-pair-controls">
      <button type="button" onClick={() => move(-1)} aria-label={t.previousPair}>←</button>
      {!reduced && <button type="button" onClick={() => setPaused(value => !value)}>
        {paused ? t.resume : t.pause}
      </button>}
      <button type="button" onClick={() => move(1)} aria-label={t.nextPair}>→</button>
    </div>
    <span className="image-pair-status visually-hidden" aria-live={playing ? 'off' : 'polite'}>
      {format(t.pairStatus, { name: current.name, n: index + 1, total: count })}
    </span>
  </div>
}
