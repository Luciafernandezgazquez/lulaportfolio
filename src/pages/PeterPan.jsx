import { projects } from '../data/projects.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import './PeterPan.css'

const project = projects.find(({ id }) => id === 'peter-pan')
const { year, hero, posterAndCover, gradientCircle, openSpreads, stackedBooks, floatingBooks, silhouette, paragraphs } = project.content

export default function PeterPan() {
  return <ProjectLayout project={project}
    footerArt={<img className="peter-pan-silhouette" {...silhouette} loading="lazy" draggable="false" />}>
    <div className="peter-pan-content project-content">
      <img className="peter-pan-hero" {...hero} fetchPriority="high" draggable="false" />
      <div className="peter-pan-objects">
        <img className="peter-pan-poster" {...posterAndCover} loading="lazy" draggable="false" />
        <img className="peter-pan-circle" {...gradientCircle} loading="lazy" draggable="false" />
        <time className="project-year" dateTime={String(year)}>{year}</time>
      </div>
      <div className="peter-pan-grid">
        <img {...openSpreads} loading="lazy" draggable="false" />
        <img {...stackedBooks} loading="lazy" draggable="false" />
        <div className="peter-pan-description project-text"><ProjectParagraphs paragraphs={paragraphs} /></div>
        <img {...floatingBooks} loading="lazy" draggable="false" />
      </div>
    </div>
  </ProjectLayout>
}
