import { useRef } from 'react'
import PortfolioHeader from '../components/PortfolioHeader.jsx'
import ProjectsIntro from '../components/projects/ProjectsIntro.jsx'
import ProjectCarousel from '../components/projects/ProjectCarousel.jsx'
import ContactSection from '../components/projects/ContactSection.jsx'
import { useText } from '../i18n/index.js'
import './Projects.css'

export default function Projects() {
  const carousel = useRef(null)
  const t = useText().projectsPage
  return <main className="projects">
    <section className="projects-welcome" aria-label={t.welcomeLabel}>
      <PortfolioHeader currentPath="/projects" />
      <ProjectsIntro carousel={carousel} />
    </section>
    <ProjectCarousel ref={carousel} />
    <ContactSection />
  </main>
}
