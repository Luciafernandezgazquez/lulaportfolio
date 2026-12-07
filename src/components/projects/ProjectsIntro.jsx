import { useEffect, useRef } from 'react'
import ArrowLink from './ArrowLink.jsx'

function CategoryNavigation({ onSelect }) {
  return <nav className="project-categories" aria-label="Project categories">
    {['Branding', 'Editorial', 'UX/UI'].map(category =>
      <button type="button" key={category} aria-disabled={!onSelect} onClick={() => onSelect?.(category)}>
        {category}<span aria-hidden="true">➜</span>
      </button>)}
  </nav>
}

function SocialLinks() {
  return <div className="project-socials">
    <a href="https://www.instagram.com/lulasgraphics/" target="_blank" rel="noopener noreferrer"
      aria-label="Instagram profile (opens in a new tab)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="18" cy="6" r="1" fill="currentColor"/></svg>
    </a>
    <a href="https://www.linkedin.com/in/lucía-fernández-gázquez-12b568367/" target="_blank" rel="noopener noreferrer"
      aria-label="LinkedIn profile (opens in a new tab)">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="3" fill="currentColor"/><path fill="var(--color-background)" d="M5 10h3v10H5zm1.5-5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 10h3v1.4c1-2.1 6.8-3.1 6.8 3.3V20h-3v-5c0-3.3-3.6-3.2-3.6 0v5H10z"/></svg>
    </a>
  </div>
}

export default function ProjectsIntro() {
  const cancelScroll = useRef(null)
  useEffect(() => () => cancelScroll.current?.(), [])

  function scrollToContact(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const contact = document.getElementById('contact')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (!contact || reduced.matches) return

    event.preventDefault()
    cancelScroll.current?.()
    const root = document.documentElement
    const start = window.scrollY
    const distance = contact.getBoundingClientRect().top
    const began = performance.now()
    const listeners = new AbortController()
    let frame
    function stop() {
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
      const t = Math.min(1, Math.max(0, (time - began) / 1100))
      const eased = t * t * (3 - 2 * t)
      window.scrollTo({ top: start + distance * eased, behavior: 'instant' })
      if (t < 1) frame = requestAnimationFrame(advance)
      else {
        if (location.hash !== '#contact') history.pushState(null, '', '#contact')
        contact.focus({ preventScroll: true })
        stop()
      }
    }
    frame = requestAnimationFrame(advance)
  }

  return <div className="projects-intro">
    <CategoryNavigation />
    <h1><span>Welcome</span>to my portfolio. Here<br/>you’ll find a selection<br/>of my work.</h1>
    <div className="intro-contact"><ArrowLink href="#contact" onClick={scrollToContact}>Contact</ArrowLink><SocialLinks /></div>
    <time dateTime="2026">2026</time>
  </div>
}
