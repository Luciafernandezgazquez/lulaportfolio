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

// Pieces: 'text', { strong }, { br } or { keep } (never split across lines, bold with strong: true). See src/i18n/en.js.
const paragraphPart = (part, i) => typeof part === 'string' ? part
  : part.br ? <br key={i} />
  : part.keep ? (part.strong ? <strong key={i} className="nowrap">{part.keep}</strong> : <span key={i} className="nowrap">{part.keep}</span>)
  : <strong key={i}>{part.strong}</strong>

export function ProjectParagraphs({ paragraphs }) {
  return paragraphs.map((parts, index) => <p key={index}>{parts.map(paragraphPart)}</p>)
}

export function ProjectDescription({ paragraphs, year }) {
  return <div className="project-description project-text">
    <ProjectParagraphs paragraphs={paragraphs} />
    <time className="project-year" dateTime={String(year)}>{year}</time>
  </div>
}
