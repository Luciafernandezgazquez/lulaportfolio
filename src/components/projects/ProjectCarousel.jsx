import { useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import { format, useText } from '../../i18n/index.js'
import { projects } from '../../data/projects.js'
import ProjectCategoryLabels from './ProjectCategoryLabels.jsx'

// The project wheel. Cards sit on an arc whose centre is off-screen to the left
// (on phones the arc is horizontal, centre below). Everything moves with transforms
// and opacity from one requestAnimationFrame loop.

const flightTime = 900
const fadeTime = 480
const stepFadeTime = 300
const mod = (value, period) => ((value % period) + period) % period
const wrap = (value, period) => mod(value + period / 2, period) - period / 2
const lerp = (a, b, t) => a + (b - a) * t
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const ease = t => t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2

// 1 at the centre, then roughly the greys in the design (0.74, 0.4), gone by 2.8 cards away.
function opacityAt(distance) {
  if (distance <= 1) return 1 - 0.26 * distance
  if (distance <= 2) return 0.74 - 0.34 * (distance - 1)
  return Math.max(0, 0.4 * (1 - (distance - 2) / 0.8))
}

export default function ProjectCarousel({ ref }) {
  const t = useText().projectsPage.carousel
  const stage = useRef(null)
  const controls = useRef(null)
  const [active, setActive] = useState(0)
  const [chosen, setChosen] = useState(null)

  useImperativeHandle(ref, () => ({ navigate: id => controls.current.navigate(id) }), [])

  useLayoutEffect(() => {
    const scene = stage.current
    const section = scene.parentElement
    const labels = scene.querySelector('.carousel-labels')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = matchMedia('(max-width: 700px)')
    const cards = [...scene.querySelectorAll('.wheel-card')].map((el, index) => ({
      el, index, inner: el.querySelector('.wheel-card-inner'), shadow: el.querySelector('.wheel-card-shadow'),
      sheen: el.querySelector('.wheel-card-sheen'), light: el.querySelector('.wheel-card-sheen > span'),
      flip: '', state: 'wheel', bias: 0, slot: index, t0: 0, from: null, shown: null, tiltX: 0, tiltY: 0,
    }))
    // The hover tilt only exists for a mouse or trackpad, and not with reduced motion.
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
    const ring = [...cards]
    let pos = 0, target = 0
    let mobile = narrow.matches
    let width = 0, height = 0, cardWidth = 0, cardHeight = 0, centreX = 0, centreY = 0
    let frame = 0, last = null
    let drag = null, pending = null, chosenCard = null, navigating = false
    let snapTimer = 0, wheelDirection = 0, wheelTotal = 0, wheelLock = 0, stepFade = null
    let activeIndex = 0, chosenIndex = null, labelKey = ''
    let perspective = 1400, hover = null, wheelRight = 0, chosenX = 0

    const nearest = card => target + wrap(ring.indexOf(card) - target, ring.length)
    const centreCard = () => ring[mod(Math.round(pos), ring.length)]

    // Depth: the active card comes forward, the others go back and turn on the Y axis to face
    // the middle, and their shadow (lift, 1 to 0) shrinks.
    const depthAt = distance => cardWidth * (0.28 - 0.42 * Math.min(distance, 3))
    function slotPose(offset) {
      const distance = Math.abs(offset)
      const depth = { z: depthAt(distance), opacity: opacityAt(distance), lift: clamp(1 - distance, 0, 1) }
      if (mobile) {
        return { ...depth, x: width / 2 + cardWidth * (0.86 * offset - 0.02 * offset * distance),
          y: centreY + cardWidth * 0.07 * offset * offset, rot: 7 * offset, turn: -14 * clamp(offset, -2.5, 2.5) }
      }
      // Measured from the design: the first neighbours sit 0.30 cards in and 0.54 cards up or
      // down, the second ones 0.84 in and 1.04 away.
      return { ...depth, x: centreX - cardWidth * 0.304 * distance ** 1.47,
        y: centreY + cardWidth * (0.545 * offset - 0.018 * offset * distance),
        rot: 12 * offset, turn: 14 * Math.min(distance, 2.5) }
    }
    const chosenPose = () => ({ x: chosenX, y: centreY, z: 0, rot: 0, turn: 0, opacity: 1, lift: 0.8 })

    function placeLabels() {
      const shown = chosenCard ?? centreCard()
      const key = `${shown.index}:${chosenCard ? 1 : 0}:${width}:${height}`
      if (key === labelKey) return
      labelKey = key
      const pill = labels.querySelector('.carousel-label')?.offsetWidth ?? 0
      const gap = pill * 0.28
      const pillHeight = pill * 39 / 169
      const paired = projects[shown.index].categories.length === 2
      const centred = paired ? (pill + gap) / 2 : 0
      let x, y
      if (mobile) {
        x = width / 2 - centred
        y = centreY + cardHeight / 2 + cardWidth * 0.26 + pillHeight / 2
        scene.style.setProperty('--open-y', `${y + pillHeight / 2 + 16}px`)
      } else {
        // Before a choice the tag is centred on the screen; afterwards it sits halfway between
        // the wheel and the chosen card. Either way it stays at least 24px clear of the wheel.
        const chosenLeft = chosenX - cardWidth / 2
        const middle = chosenCard ? (wheelRight + chosenLeft) / 2 : width / 2
        const groupHalf = paired ? pill + gap / 2 : pill / 2
        x = Math.max(middle, wheelRight + 24 + groupHalf) - centred
        y = centreY - pillHeight / 2
      }
      scene.style.setProperty('--tag-x', `${x}px`)
      scene.style.setProperty('--tag-y', `${y}px`)
    }

    function syncState() {
      const centre = centreCard().index
      if (centre !== activeIndex) setActive(activeIndex = centre)
      const picked = chosenCard?.index ?? null
      if (picked !== chosenIndex) {
        setChosen(chosenIndex = picked)
        section.toggleAttribute('data-chosen', picked !== null)
      }
      placeLabels()
    }

    function apply(card, pose, rotateY, opacity, z) {
      card.el.style.transform = `translate3d(${pose.x - cardWidth / 2}px, ${pose.y - cardHeight / 2}px, ${pose.z}px) ` +
        `rotateY(${pose.turn}deg) rotate(${pose.rot}deg)`
      // The flip and the hover tilt happen on an inner layer: the card's own opacity would
      // flatten it and hide the back.
      const tilted = card.tiltX || card.tiltY
      const flip = rotateY || tilted
        ? `perspective(${cardWidth * 4}px) rotateX(${card.tiltX}deg) rotateY(${rotateY + card.tiltY}deg)` : ''
      if (flip !== card.flip) card.inner.style.transform = card.flip = flip
      // The shadow grows with the lift, and fades out while the card is turned over in the flip.
      const lift = pose.lift, edge = Math.max(0, Math.cos(rotateY * Math.PI / 180)) ** 2
      card.shadow.style.opacity = String((0.3 + 0.7 * lift) * edge)
      card.shadow.style.transform = `translate3d(0, ${cardWidth * (0.015 + 0.045 * lift)}px, 0) scale(${0.9 + 0.08 * lift})`
      const shine = tilted ? Math.min(1, Math.hypot(card.tiltX, card.tiltY) / 5) : 0
      card.sheen.style.opacity = String(shine)
      if (shine) card.light.style.transform = `translate(${card.tiltY * 3}%, ${-card.tiltX * 3}%)`
      card.el.style.opacity = String(opacity)
      card.el.style.zIndex = String(z)
      const shown = opacity > 0.01
      if (shown !== card.shown) {
        card.shown = shown
        card.el.style.visibility = shown ? '' : 'hidden'
        card.el.tabIndex = shown ? 0 : -1
        card.el.setAttribute('aria-hidden', String(!shown))
      }
    }

    function paint(now) {
      const length = ring.length
      ring.forEach((card, i) => { card.slot = wrap(i - pos, length) + card.bias })
      const wheelFade = stepFade ? Math.abs(1 - 2 * clamp((now - stepFade.t0) / stepFadeTime, 0, 1)) : 1
      for (const card of cards) {
        if (card.state === 'wheel') {
          const pose = slotPose(card.slot)
          apply(card, pose, 0, pose.opacity * wheelFade, 100 - Math.round(Math.abs(card.slot) * 10))
        } else if (card.state === 'chosen') {
          apply(card, chosenPose(), 0, 1, 300)
        } else {
          const outbound = card.state === 'out'
          const duration = reduced.matches ? fadeTime : flightTime
          const progress = clamp((now - card.t0) / duration, 0, 1)
          const wheel = outbound ? card.from : slotPose(card.slot)
          const right = chosenPose()
          const [start, end] = outbound ? [wheel, right] : [right, wheel]
          if (reduced.matches) {
            // No flip: fade out where it was, fade in where it lands.
            const first = progress < 0.5
            apply(card, first ? start : end, 0,
              (first ? start.opacity : end.opacity) * Math.abs(1 - 2 * progress), outbound ? 400 : 99)
          } else {
            // The card rises towards the viewer halfway through its flight.
            const e = ease(progress)
            const pose = { x: lerp(start.x, end.x, e), y: lerp(start.y, end.y, e), rot: lerp(start.rot, end.rot, e),
              z: lerp(start.z, end.z, e) + cardWidth * 0.6 * Math.sin(Math.PI * e), turn: lerp(start.turn, end.turn, e),
              lift: lerp(start.lift, end.lift, e) }
            apply(card, pose, outbound ? 360 * e : -360 * e, lerp(start.opacity, end.opacity, e), 400)
          }
          if (progress === 1) card.state = outbound ? 'chosen' : 'wheel'
        }
      }
      syncState()
    }

    // Change which cards are on the wheel without anything jumping: each card keeps where it
    // was drawn as a bias, and the bias eases away.
    function reshape(change) {
      const drawn = new Map(ring.map(card => [card, card.slot]))
      const shift = Math.floor(pos / ring.length) * ring.length
      pos -= shift
      target -= shift
      change()
      const length = ring.length
      ring.forEach((card, i) => {
        const bias = drawn.has(card) ? wrap(drawn.get(card) - wrap(i - pos, length), length) : 0
        card.bias = reduced.matches || Math.abs(bias) > 2 ? 0 : bias
      })
    }

    function launch(card, now) {
      chosenCard = card
      if (mobile) return
      reshape(() => {
        const i = ring.indexOf(card)
        pos = i + wrap(pos - i, ring.length)
        target = i + wrap(target - i, ring.length)
        ring.splice(i, 1)
      })
      card.from = slotPose(card.slot)
      card.state = 'out'
      card.t0 = now
    }

    function sendBack(now) {
      const card = chosenCard
      chosenCard = null
      if (!card || mobile) return
      reshape(() => ring.splice(ring.filter(other => other.index < card.index).length, 0, card))
      card.state = 'back'
      card.t0 = now
      target = nearest(card)
    }

    function choose(card) {
      if (chosenCard && chosenCard !== card) sendBack(performance.now())
      pending = card
      target = nearest(card)
      requestTick()
    }

    function open(card, newTab) {
      const path = projects[card.index].pagePath
      if (!path) return
      if (newTab) window.open(path, '_blank', 'noopener')
      else window.location.assign(path)
    }

    function activate(card, event) {
      if (card.state === 'out' || card.state === 'back') return
      if (card === chosenCard) open(card, event?.metaKey || event?.ctrlKey)
      else choose(card)
    }

    function dismiss() {
      pending = null
      const card = chosenCard
      if (!card) return null
      sendBack(performance.now())
      requestTick()
      return card
    }

    function step(direction) {
      pending = null
      if (mobile) chosenCard = null
      target = Math.round(target) + direction
      requestTick()
    }

    function busy() {
      return pos !== target || navigating || pending || stepFade ||
        cards.some(card => card.bias || card.state === 'out' || card.state === 'back' ||
          Math.abs(card.tiltX - (hover?.card === card ? hover.x : 0)) > 0.01 ||
          Math.abs(card.tiltY - (hover?.card === card ? hover.y : 0)) > 0.01)
    }

    function requestTick() {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    function tick(now) {
      frame = 0
      const dt = last === null ? 16 : clamp(now - last, 0, 64)
      last = now
      const following = !navigating && !(drag?.moved && !reduced.matches)
      if (following && reduced.matches) {
        // Reduced motion: no glide, the wheel fades out, changes and fades back in.
        if (!stepFade && pos !== target) stepFade = { t0: now, swapped: false }
        if (stepFade) {
          const progress = (now - stepFade.t0) / stepFadeTime
          if (progress >= 0.5 && !stepFade.swapped) {
            pos = target
            stepFade.swapped = true
          }
          if (progress >= 1) stepFade = null
        }
      } else if (following) {
        pos += (target - pos) * (1 - Math.exp(-dt / 110))
        if (Math.abs(target - pos) < 0.0005) pos = target
      }
      const tiltEase = 1 - Math.exp(-dt / 120)
      for (const card of cards) {
        card.bias *= Math.exp(-dt / 150)
        if (Math.abs(card.bias) < 0.0005) card.bias = 0
        const aimed = hover?.card === card && card.state === 'wheel' && card === centreCard()
        card.tiltX += ((aimed ? hover.x : 0) - card.tiltX) * tiltEase
        card.tiltY += ((aimed ? hover.y : 0) - card.tiltY) * tiltEase
        if (Math.abs(card.tiltX) < 0.01 && !aimed) card.tiltX = 0
        if (Math.abs(card.tiltY) < 0.01 && !aimed) card.tiltY = 0
      }
      if (pending && !drag && Math.abs(target - pos) < 0.04) {
        launch(pending, now)
        pending = null
      }
      paint(now)
      if (busy()) requestTick()
      else last = null
    }

    function measure() {
      const wasMobile = mobile
      mobile = narrow.matches
      if (wasMobile !== mobile && chosenCard) {
        // Switching layouts puts a chosen card straight back on the wheel.
        const card = chosenCard
        chosenCard = null
        if (card.state !== 'wheel') {
          card.state = 'wheel'
          if (!ring.includes(card)) ring.splice(ring.filter(other => other.index < card.index).length, 0, card)
          target = pos = nearest(card)
        }
      }
      width = scene.clientWidth
      height = scene.clientHeight
      cardWidth = parseFloat(getComputedStyle(scene).fontSize)
      cardHeight = cardWidth * 840 / 940
      centreX = mobile ? width / 2 : width * 0.1257 + cardWidth / 2
      centreY = mobile ? height * 0.44 : height / 2
      perspective = clamp(cardWidth * 5.3, 1200, 1600)
      scene.style.perspective = `${perspective}px`
      scene.style.perspectiveOrigin = `${centreX}px ${centreY}px`
      // The chosen card sits where the design puts it, unless a narrow screen leaves too little
      // room between it and the wheel for two tags.
      const pill = labels.querySelector('.carousel-label')?.offsetWidth ?? 0
      wheelRight = centreX + cardWidth / 2 * perspective / (perspective - depthAt(0))
      chosenX = Math.max(width * 0.7674, wheelRight + 48 + pill * 2.28 + cardWidth / 2)
      labelKey = ''
      paint(performance.now())
    }

    // Wheel and trackpad scrolling only turn the wheel while the pointer is over it.
    const overWheel = event => !mobile && event.clientX - scene.getBoundingClientRect().left < centreX + cardWidth * 1.1

    function onWheel(event) {
      if (navigating || !overWheel(event)) return
      event.preventDefault()
      pending = null
      let delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
      if (event.deltaMode === 1) delta *= 33
      else if (event.deltaMode === 2) delta *= height
      clearTimeout(snapTimer)
      if (reduced.matches) {
        wheelTotal += delta
        snapTimer = setTimeout(() => { wheelTotal = 0 }, 200)
        if (Math.abs(wheelTotal) > 40 && event.timeStamp - wheelLock > 450) {
          step(Math.sign(wheelTotal))
          wheelTotal = 0
          wheelLock = event.timeStamp
        }
        return
      }
      wheelDirection = Math.sign(delta)
      target = clamp(target + delta / (cardWidth * 0.5), pos - 3, pos + 3)
      // When the scrolling stops, settle on a card, leaning the way it was going.
      snapTimer = setTimeout(() => {
        target = Math.round(target + wheelDirection * 0.25)
        requestTick()
      }, 140)
      requestTick()
    }

    function down(event) {
      if (!event.isPrimary || event.button !== 0 || navigating) return
      if (event.target.closest('.wheel-open')) return
      const element = event.target.closest('.wheel-card')
      const card = element ? cards[element.dataset.index] : null
      const base = { id: event.pointerId, x: event.clientX, y: event.clientY, card, empty: !card }
      if (!card && !mobile && !overWheel(event)) {
        drag = { ...base, locked: true }
        return
      }
      clearTimeout(snapTimer)
      drag = { ...base, from: pos, moved: false, locked: Boolean(card && card.state !== 'wheel'),
        samples: [[event.timeStamp, pos]] }
      if (!drag.locked) section.setPointerCapture(event.pointerId)
    }

    // The active card tilts towards the cursor, at most 8 degrees.
    function aim(event) {
      const element = event.target.closest?.('.wheel-card')
      const card = element && cards[element.dataset.index]
      if (drag || navigating || reduced.matches || !finePointer.matches || event.pointerType !== 'mouse' ||
        !card || card !== centreCard() || card.state !== 'wheel') {
        if (hover) {
          hover = null
          requestTick()
        }
        return
      }
      const box = element.getBoundingClientRect()
      const across = clamp((event.clientX - box.left) / box.width * 2 - 1, -1, 1)
      const down = clamp((event.clientY - box.top) / box.height * 2 - 1, -1, 1)
      hover = { card, x: -down * 8, y: across * 8 }
      requestTick()
    }

    function move(event) {
      aim(event)
      if (drag?.id !== event.pointerId || drag.locked) return
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y
      if (!drag.moved && Math.hypot(dx, dy) < 6) return
      if (!drag.moved) {
        drag.moved = true
        pending = null
        if (mobile) chosenCard = null
      }
      if (reduced.matches) return
      pos = drag.from - (mobile ? dx / (cardWidth * 0.86) : dy / (cardWidth * 0.53))
      target = pos
      drag.samples.push([event.timeStamp, pos])
      if (drag.samples.length > 6) drag.samples.shift()
      requestTick()
    }

    function end(event) {
      if (drag?.id !== event.pointerId) return
      const { moved, card, empty, samples, x, y } = drag
      const released = event.type === 'pointerup'
      drag = null
      if (moved) {
        if (reduced.matches) {
          step(-Math.sign(mobile ? event.clientX - x : event.clientY - y))
          return
        }
        // Momentum: carry on at the release speed for a moment, then settle on a card.
        const [time, then] = samples.find(([time]) => event.timeStamp - time < 100) ?? samples.at(-1)
        const velocity = (pos - then) / Math.max(16, event.timeStamp - time)
        target = Math.round(pos + clamp(velocity * 220, -3, 3))
        requestTick()
      } else if (released && card) {
        activate(card, event)
      } else if (released && empty) {
        dismiss()
      }
    }

    function onKey(event) {
      if (event.target.closest('input, textarea')) return
      const keys = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }
      if (!(event.key in keys)) return
      event.preventDefault()
      step(keys[event.key])
      ring[mod(Math.round(target), ring.length)].el.focus({ preventScroll: true })
    }

    function onEscape(event) {
      if (event.key !== 'Escape') return
      const card = dismiss()
      if (card && section.contains(document.activeElement)) card.el.focus({ preventScroll: true })
    }

    controls.current = {
      navigate(id) {
        dismiss()
        clearTimeout(snapTimer)
        navigating = true
        const card = cards[projects.findIndex(project => project.id === id)]
        const from = pos, to = nearest(card)
        requestTick()
        return progress => {
          if (progress === null) {
            navigating = false
            target = Math.round(pos)
          } else {
            pos = from + (to - from) * progress
            target = progress === 1 ? to : pos
            if (progress === 1) navigating = false
          }
          requestTick()
        }
      },
      activate: (index, event) => activate(cards[index], event),
      // Tabbing to a card turns the wheel to it.
      focus(index) {
        const card = cards[index]
        if (card.state !== 'wheel' || card === chosenCard) return
        pending = null
        if (mobile) chosenCard = null
        target = nearest(card)
        requestTick()
      },
      openChosen: event => chosenCard && open(chosenCard, event.metaKey || event.ctrlKey),
    }

    const observer = new ResizeObserver(measure)
    observer.observe(scene)
    const listeners = [
      [section, 'wheel', onWheel, { passive: false }], [section, 'pointerdown', down],
      [section, 'pointermove', move], [section, 'pointerup', end], [section, 'pointercancel', end],
      [section, 'pointerleave', aim],
      [section, 'keydown', onKey], [document, 'keydown', onEscape], [narrow, 'change', measure],
      [reduced, 'change', () => { stepFade = null; requestTick() }],
    ]
    for (const [element, name, fn, options] of listeners) element.addEventListener(name, fn, options)
    measure()
    return () => {
      observer.disconnect()
      clearTimeout(snapTimer)
      cancelAnimationFrame(frame)
      for (const [element, name, fn, options] of listeners) element.removeEventListener(name, fn, options)
      controls.current = null
    }
  }, [])

  const shown = projects[chosen ?? active]
  return <section id="projects-carousel" tabIndex={-1} className="wheel" aria-label={t.label}>
    <div className="wheel-stage" ref={stage} role="group" aria-label={t.wheel}>
      {projects.map((project, i) => <button key={project.id} className={chosen === i ? 'wheel-card is-chosen' : 'wheel-card'} type="button" data-index={i}
        aria-label={chosen === i ? format(t.openProject, { title: project.title }) : project.title}
        onClick={event => { if (event.detail === 0) controls.current.activate(i, event) }}
        onFocus={event => { if (event.currentTarget.matches(':focus-visible')) controls.current.focus(i) }}>
        <span className="wheel-card-shadow" aria-hidden="true" />
        <span className="wheel-card-lift">
          <span className="wheel-card-inner">
            <img src={project.image} width="940" height="840" alt="" draggable="false" />
            <span className="wheel-card-sheen" aria-hidden="true"><span /></span>
            <span className="wheel-card-back" aria-hidden="true" />
          </span>
        </span>
      </button>)}
      <ProjectCategoryLabels categories={shown.categories} />
      <button type="button" className="wheel-open" hidden={chosen === null}
        onClick={event => controls.current.openChosen(event)}>{t.open}</button>
    </div>
    <p className="visually-hidden" aria-live="polite">{shown.title}</p>
  </section>
}
