import { useText, format } from '../../i18n/index.js'
import { useEffect, useRef, useState } from 'react'
import './ProjectSlideshow.css'

export default function ProjectSlideshow({ title, slides }) {
  const t = useText().slideshow
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const preceding = useRef(null)
  const upcoming = useRef(null)
  const wrap = value => ((value % slides.length) + slides.length) % slides.length
  const index = wrap(step)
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
    const timer = window.setTimeout(async () => {
      try {
        await upcoming.current?.decode()
        if (!cancelled) setStep(step + 1)
      } catch {
        if (!cancelled) setPaused(true)
      }
    }, 3000)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [step, playing])
  const touch = useRef(null)
  const swiped = useRef(false)
  async function move(direction) {
    const target = direction > 0 ? upcoming.current : preceding.current
    try {
      await target.decode()
      setStep(current => current === step ? step + direction : current)
    } catch {
      setPaused(true)
    }
  }

  return <section className="project-slideshow" aria-roledescription="carousel" aria-label={title} tabIndex={0}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}
    onPointerDown={event => {
      swiped.current = false
      if (event.pointerType === 'touch' && event.isPrimary) touch.current = { x: event.clientX, y: event.clientY }
    }}
    onPointerCancel={() => { touch.current = null }}
    onPointerUp={event => {
      if (!touch.current) return
      const dx = event.clientX - touch.current.x
      const dy = event.clientY - touch.current.y
      touch.current = null
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
        swiped.current = true
        move(dx < 0 ? 1 : -1)
      }
    }}>
    <div className="slide-track">
      {[-1, 0, 1].map(offset => {
        const { src, description } = slides[wrap(step + offset)]
        return <div key={step + offset} className="slide" aria-hidden={offset !== 0}>
          <img ref={offset === 1 ? upcoming : offset === -1 ? preceding : undefined} src={src} alt={description} draggable="false" />
        </div>
      })}
    </div>
    {[-1, 1].map(direction => {
      const previous = direction < 0
      return <button key={direction} type="button" className={previous ? 'previous-slide' : 'next-slide'}
        aria-label={previous ? t.previousSlide : t.nextSlide}
        onClick={event => {
          if (!swiped.current || event.detail === 0) move(direction)
        }}><span aria-hidden="true">{previous ? '←' : '→'}</span></button>
    })}
    {!reduced && <button className="slide-playback" type="button" onClick={() => setPaused(value => !value)}>
      {paused ? t.resume : t.pause}
    </button>}
    <span className="slide-status visually-hidden" aria-live={playing ? 'off' : 'polite'}>{format(t.slideStatus, { n: index + 1, total: slides.length })} {slides[index].description}</span>
  </section>
}
