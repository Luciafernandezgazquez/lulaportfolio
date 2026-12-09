import PortfolioHeader from '../PortfolioHeader.jsx'
import CategoryBadge from './CategoryBadge.jsx'
import './ProjectLayout.css'

export default function ProjectLayout({ project, categories = project.categories, footerArt, children }) {
  return <main className={`project-detail ${project.id}`} aria-label={project.title}>
    <PortfolioHeader currentPath="/projects" />
    {children}
    <footer className="project-badges">
      {footerArt}
      {categories.map(name => <CategoryBadge key={name} name={name} visible />)}
    </footer>
  </main>
}

export function ProjectParagraphs({ paragraphs }) {
  return paragraphs.map((parts, index) => <p key={index}>{parts.map((part, i) =>
    typeof part === 'string' ? part : part.br ? <br key={i} /> : <strong key={i}>{part.strong}</strong>)}</p>)
}

export function ProjectDescription({ paragraphs, year }) {
  return <div className="project-description project-text">
    <ProjectParagraphs paragraphs={paragraphs} />
    <time className="project-year" dateTime={String(year)}>{year}</time>
  </div>
}
