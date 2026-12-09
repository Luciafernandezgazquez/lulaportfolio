import { useText } from '../../i18n/index.js'
import ProjectCategoryLabels from './ProjectCategoryLabels.jsx'
import { useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import { projects } from '../../data/projects.js'

const count = projects.length
const start = 3
const travelTime = 8000
const mod = (value, period) => ((value % period) + period) % period
const nearest = (index, position) => position + mod(index - position + count / 2, count) - count / 2
// Repeated artwork passes outside the viewport before it wraps to the other side.
const track = [...projects, ...projects, ...projects]

function ProjectCard({ project, slot }) {
  return (
    <button className="project-card" type="button" tabIndex={-1} data-slot={slot} aria-label={project.title}>
      <span className="card-ground-shadow" aria-hidden="true" />
      <span className="card-edge" aria-hidden="true" />
      <img src={project.image} width="940" height="840" alt="" draggable="false" />
    </button>
  )
}

function CarouselIndicators({ active, select, label }) {
  return <div className="carousel-indicators" aria-label={label}>
    {projects.map(({ id, title }, index) => <button key={id} type="button"
      aria-label={title} aria-current={active === index ? 'true' : undefined}
      onClick={() => select(index)} />)}
  </div>
}

export default function ProjectCarousel({ ref }) {
  const t = useText().projectsPage.carousel
  const stage = useRef(null)
  const controls = useRef(null)
  const [active, setActive] = useState(start)

  const [paused, setPaused] = useState(false)

  useImperativeHandle(ref, () => ({ navigate: id => controls.current.navigate(id) }), [])

  useLayoutEffect(() => {
    const scene = stage.current
    const section = scene.parentElement
    const cards = [...scene.querySelectorAll('.project-card')]
    const shadows = cards.map(card => card.querySelector('.card-ground-shadow'))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let position = start, activeIndex = start
    let frame = 0, lastTime = null
    let drag = null, snap = null, speed = 0
    let visible = false, keyboardFocus = false, userPaused = false
    let categoryNavigation = false, holdTimer = 0
    let cardWidth, perspective, stageWidth

    function paint() {
      const closest = mod(Math.round(position), count)
      if (closest !== activeIndex) {
        activeIndex = closest
        setActive(closest)
      }
      cards.forEach((card, index) => {
        const offset = mod(index - position + track.length / 2, track.length) - track.length / 2
        const d = Math.abs(offset)
        card.hidden = d > 5
        if (card.hidden) return
        // Ease into depth at the front of the track so the face passes smoothly through centre.
        const front = Math.min(d, 1)
        const depthRatio = 0.67 * front * front * (2 - front) + 0.42 * Math.min(Math.max(d - 1, 0), 2)
        const depth = cardWidth * depthRatio
        const distance = cardWidth * (Math.min(d, 1) * 0.99
          + Math.min(Math.max(d - 1, 0), 1) * 0.60
          + Math.min(Math.max(d - 2, 0), 1) * 0.34)
          + Math.max(0, d - 3) * stageWidth / 2
        const x = distance * (1 + depth / perspective)
        const edgeAngle = Math.atan2(perspective + depth, x)
        const tilt = Math.min(d * 0.85, edgeAngle * 0.92)
        card.style.transform = `translateX(${Math.sign(offset) * x}px) translateZ(${-depth}px) rotateY(${Math.sign(offset) * tilt}rad)`
        shadows[index].style.opacity = String(0.095 / (1 + depthRatio))
        card.style.zIndex = String(Math.round(1000 - d * 100))
        card.setAttribute('aria-hidden', String(d > 3.5))
      })
    }

    function measure() {
      stageWidth = scene.clientWidth
      cardWidth = parseFloat(getComputedStyle(scene).getPropertyValue('font-size'))
      perspective = cardWidth * 2.7
      scene.style.perspective = perspective + 'px'
      paint()
    }

    function canDrift() {
      return !categoryNavigation && !holdTimer && !userPaused && !reduced.matches && !keyboardFocus && !drag
    }

    function requestTick() {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(tick)
    }

    function tick(time) {
      frame = 0
      const dt = lastTime === null ? 0 : Math.min(64, Math.max(0, time - lastTime))
      lastTime = time
      if (snap) {
        snap.elapsed += dt
        const t = reduced.matches ? 1 : Math.min(1, snap.elapsed / 560)
        position = snap.to + (snap.from - snap.to) * (1 - t) ** 3
        if (t === 1) snap = null
      } else if (reduced.matches || userPaused) {
        speed = 0
      } else if (!drag) {
        const desired = canDrift() ? 1 : 0
        speed += (desired - speed) * (1 - Math.exp(-dt / 90))
        if (Math.abs(speed - desired) < 0.001) speed = desired
        position += dt * speed / travelTime
      }
      paint()
      if (snap || speed > 0 || canDrift()) requestTick()
      if (!frame) lastTime = null
    }

    function clearHold() {
      clearTimeout(holdTimer)
      holdTimer = 0
    }

    function settle(next) {
      clearHold()
      speed = 0
      snap = { from: position, to: Math.round(next), elapsed: 0 }
      requestTick()
    }

    controls.current = {
      navigate(id) {
        clearHold()
        categoryNavigation = true
        speed = 0
        snap = null
        const from = position
        const to = nearest(projects.findIndex(project => project.id === id), from)
        return progress => {
          if (progress === null) {
            categoryNavigation = false
            requestTick()
            return
          }
          position = progress === 1 ? to : from + (to - from) * progress
          paint()
          if (progress === 1) {
            categoryNavigation = false
            holdTimer = window.setTimeout(() => {
              holdTimer = 0
              requestTick()
            }, 3000)
          }
        }
      },
      openActive() {
        const path = projects[activeIndex].pagePath
        if (path) window.location.assign(path)
      },
      select: index => settle(nearest(index, position)),
      step: direction => settle((snap?.to ?? Math.round(position)) + direction),
      toggle() {
        userPaused = !userPaused
        setPaused(userPaused)
        speed = 0
        requestTick()
      },
    }
    function down(e) {
      if (!e.isPrimary || e.button !== 0) return
      clearHold()
      speed = 0
      snap = null
      drag = { id: e.pointerId, x: e.clientX, from: position, moved: false,
        slot: e.target.closest('[data-slot]')?.dataset.slot }
      scene.focus({ preventScroll: true })
      scene.setPointerCapture(e.pointerId)
    }
    function move(e) {
      if (drag?.id !== e.pointerId) return
      const dx = drag.x - e.clientX
      if (!drag.moved && Math.abs(dx) < 5) return
      drag.moved = true
      position = drag.from + dx / (cardWidth * 0.8)
      requestTick()
    }
    function end(e) {
      if (drag?.id !== e.pointerId) return
      const { moved, slot } = drag
      drag = null
      if (moved && canDrift()) {
        // Resume from the released position, including fractional card offsets.
        requestTick()
      } else if (e.type === 'pointerup' && !moved && slot !== undefined) {
        const index = Number(slot) % count
        const path = projects[index].pagePath
        if (index === activeIndex && path) window.location.assign(path)
        settle(nearest(index, position))
      } else settle(position)
    }
    function syncFocus() {
      keyboardFocus = document.activeElement !== section && section.contains(document.activeElement) &&
        document.activeElement.matches(':focus-visible')
      requestTick()
    }
    function onKey() {
      keyboardFocus = true
      requestTick()
    }
    function pointerInput() {
      keyboardFocus = false
      requestTick()
    }
    function focusOut(e) {
      if (!section.contains(e.relatedTarget)) {
        keyboardFocus = false
        requestTick()
      }
    }
    function syncVisibility() {
      cancelAnimationFrame(frame)
      frame = 0
      lastTime = null
      if (reduced.matches) speed = 0
      requestTick()
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncVisibility()
    })
    visibility.observe(scene)
    const events = [
      [document, 'visibilitychange', syncVisibility], [reduced, 'change', syncVisibility],
      [section, 'focusin', syncFocus], [section, 'focusout', focusOut],
      [section, 'keydown', onKey], [section, 'pointerdown', pointerInput],
    ]
    for (const [element, name, fn] of events) element.addEventListener(name, fn)
    const observer = new ResizeObserver(measure)
    observer.observe(scene)
    measure()
    const listeners = { pointerdown: down, pointermove: move, pointerup: end, lostpointercapture: end, pointercancel: end }
    for (const [name, fn] of Object.entries(listeners)) scene.addEventListener(name, fn)
    return () => {
      clearHold()
      observer.disconnect()
      visibility.disconnect()
      for (const [element, name, fn] of events) element.removeEventListener(name, fn)
      cancelAnimationFrame(frame)
      for (const [name, fn] of Object.entries(listeners)) scene.removeEventListener(name, fn)
      controls.current = null
    }
  }, [])

  return <section id="projects-carousel" tabIndex={-1} className="carousel" aria-label={t.label} aria-roledescription="carousel"
    onKeyDown={e => {
      if (e.key === 'Enter' && e.target === stage.current) controls.current.openActive()
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        controls.current.step(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    <div className="carousel-stage" ref={stage} tabIndex={0} role="group" aria-label={t.cards}>
      <ProjectCategoryLabels categories={projects[active].categories} />
      {track.map((project, i) => <ProjectCard key={i} project={project} slot={i} />)}
    </div>
    <div className="carousel-controls">
      <CarouselIndicators active={active} select={index => controls.current.select(index)} label={t.select} />
      <button type="button" className="carousel-motion" onClick={() => controls.current.toggle()}>
        {paused ? t.resume : t.pause}
      </button>
    </div>
  </section>
}
