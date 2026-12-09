import { projects } from '../data/projects.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import PhotoReveal from '../components/projects/PhotoReveal.jsx'
import './OnBloom.css'

const project = projects.find(({ id }) => id === 'on-bloom')
const { year, categories, hero, footer, photos, paragraphs } = project.content

export default function OnBloom() {
  return <ProjectLayout project={project} categories={categories}
    footerArt={<img className="on-bloom-footer" {...footer} loading="lazy" draggable="false" />}>
    <div className="on-bloom-content project-content">
      <img className="on-bloom-hero" {...hero} fetchPriority="high" draggable="false" />
      <PhotoReveal photos={photos} label="On Bloom photographs, revealed as you move across this area">
        <div className="on-bloom-description project-text" data-reveal-avoid><ProjectParagraphs paragraphs={paragraphs} /></div>
        <time className="on-bloom-year project-year" dateTime={String(year)} data-reveal-avoid>{year}</time>
      </PhotoReveal>
    </div>
  </ProjectLayout>
}
