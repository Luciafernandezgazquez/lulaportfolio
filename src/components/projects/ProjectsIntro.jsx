import { Fragment, useEffect, useRef } from 'react'
import { useText } from '../../i18n/index.js'
import ArrowLink from './ArrowLink.jsx'

const destinations = { Branding: 'komvida', Editorial: 'peter-pan', 'UX/UI': 'stap' }

function CategoryNavigation({ onSelect }) {
  const t = useText()
  return <nav className="project-categories" aria-label={t.projectsPage.categoriesLabel}>
    {Object.entries(destinations).map(([category, id]) =>
      <button type="button" key={category} onClick={() => onSelect(id)}>
        <span className="category-label">{t.categories[category] ?? category}</span>
        <span className="category-arrow" aria-hidden="true">➜</span>
      </button>)}
  </nav>
}

function SocialLinks() {
  const t = useText().projectsPage
  return <div className="project-socials">
    <a href="https://www.instagram.com/lulasgraphics/" target="_blank" rel="noopener noreferrer"
      aria-label={t.instagram}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="18" cy="6" r="1" fill="currentColor"/></svg>
    </a>
    <a href="https://www.linkedin.com/in/lucía-fernández-gázquez-12b568367/" target="_blank" rel="noopener noreferrer"
      aria-label={t.linkedin}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="3" fill="currentColor"/><path fill="var(--color-background)" d="M5 10h3v10H5zm1.5-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 10h3v1.4c1-2.1 6.8-3.1 6.8 3.3V20h-3v-5c0-3.3-3.6-3.2-3.6 0v5H10z"/></svg>
    </a>
  </div>
}

export default function ProjectsIntro({ carousel }) {
  const t = useText().projectsPage
  const [welcome, ...lines] = t.headline
  const cancelScroll = useRef(null)
  useEffect(() => () => cancelScroll.current?.(), [])

  function scrollToSection(id, projectId) {
    cancelScroll.current?.()
    const section = document.getElementById(id)
    const updateCarousel = projectId ? carousel.current.navigate(projectId) : null
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    const start = window.scrollY
    const distance = section.getBoundingClientRect().top
    const began = performance.now()
    const listeners = new AbortController()
    let frame
    function stop() {
      updateCarousel?.(null)
      cleanup()
    }
    function cleanup() {
      cancelAnimationFrame(frame)
      root.classList.remove('scrolling-to-contact')
      listeners.abort()
      cancelScroll.current = null
    }
    cancelScroll.current = stop
    root.classList.add('scrolling-to-contact')
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(type, stop, { passive: true, signal: listeners.signal })
    }
    reduced.addEventListener('change', stop, { signal: listeners.signal })
    function advance(time) {
      const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (time - began) / 1100))
      const eased = t * t * (3 - 2 * t)
      updateCarousel?.(eased)
      window.scrollTo({ top: start + distance * eased, behavior: 'instant' })
      if (t < 1) frame = requestAnimationFrame(advance)
      else {
        if (location.hash !== '#' + id) history.pushState(null, '', '#' + id)
        section.focus({ preventScroll: true })
        cleanup()
      }
    }
    frame = requestAnimationFrame(advance)
  }

  return <div className="projects-intro">
    <CategoryNavigation onSelect={id => scrollToSection('projects-carousel', id)} />
    <h1><span>{welcome}</span>{lines.map((line, i) => <Fragment key={i}>{i > 0 && <br/>}{line}</Fragment>)}</h1>
    <div className="intro-contact"><ArrowLink href="#contact" onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      scrollToSection('contact')
    }}>{t.contact}</ArrowLink><SocialLinks /></div>
    <time dateTime="2026">2026</time>
  </div>
}
