import PortfolioHeader from '../PortfolioHeader.jsx'
import CategoryBadge from './CategoryBadge.jsx'

export default function ProjectLayout({ project, children }) {
  return <main className={`project-detail ${project.id}`} aria-label={project.title}>
    <PortfolioHeader currentPath="/projects" />
    {children}
    <footer className="project-badges">
      {project.categories.map(name => <CategoryBadge key={name} name={name} visible />)}
    </footer>
  </main>
}

export function ProjectDescription({ paragraphs, year }) {
  return <div className="project-description">
    {paragraphs.map((parts, index) => <p key={index}>{parts.map((part, i) =>
      typeof part === 'string' ? part : <strong key={i}>{part.strong}</strong>)}</p>)}
    <time>{year}</time>
  </div>
}
