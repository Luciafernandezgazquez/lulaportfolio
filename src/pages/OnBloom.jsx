import { useProject } from '../data/projects.js'
import { useText } from '../i18n/index.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import PhotoReveal from '../components/projects/PhotoReveal.jsx'
import './OnBloom.css'


export default function OnBloom() {
  const project = useProject('on-bloom')
  const { year, categories, hero, footer, photos, photoAlts, paragraphs } = project.content
  const text = useText()
  const t = text.projects['on-bloom']
  return <ProjectLayout project={project} categories={categories}
    footerArt={<img className="on-bloom-footer" {...footer} loading="lazy" draggable="false" />}>
    <div className="on-bloom-content project-content">
      <img className="on-bloom-hero" {...hero} fetchPriority="high" draggable="false" />
      <PhotoReveal photos={photos} alts={photoAlts} label={t.revealLabel} showAllLabel={text.photoReveal.showAll}>
        <div className="on-bloom-description project-text" data-reveal-avoid><ProjectParagraphs paragraphs={paragraphs} /></div>
        <time className="on-bloom-year project-year" dateTime={String(year)} data-reveal-avoid>{year}</time>
      </PhotoReveal>
    </div>
  </ProjectLayout>
}
