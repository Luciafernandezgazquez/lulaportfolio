import { useRef } from 'react'
import Navigation from '../components/Navigation.jsx'
import ProjectsIntro from '../components/projects/ProjectsIntro.jsx'
import ProjectCarousel from '../components/projects/ProjectCarousel.jsx'
import ContactSection from '../components/projects/ContactSection.jsx'
import './Projects.css'

export default function Projects() {
  const carousel = useRef(null)
  return <main className="projects">
    <section className="projects-welcome" aria-label="Welcome">
      <header className="about-header">
        <a className="about-logo" href="/" aria-label="Home"><img src="/images/CIRCLE_HOME.png" width="2000" height="1333" alt=""/></a>
        <Navigation currentPath="/projects" />
      </header>
      <ProjectsIntro carousel={carousel} />
    </section>
    <ProjectCarousel ref={carousel} />
    <ContactSection />
  </main>
}
