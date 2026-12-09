import { projects } from '../data/projects.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import ImagePairSlideshow from '../components/projects/ImagePairSlideshow.jsx'
import './Pami.css'

const project = projects.find(({ id }) => id === 'pami')
const { year, categories, mainArtwork, labelSize, labelPairs, mockups, paragraphs } = project.content
const bottleSizes = '(max-width: 760px) 90vw, 40vw'

export default function Pami() {
  return <ProjectLayout project={project} categories={categories}>
    <div className="pami-content project-content">
      <div className="pami-hero">
        <img {...mainArtwork} fetchPriority="high" draggable="false" />
        <time className="project-year" dateTime={String(year)}>{year}</time>
      </div>
      <section className="pami-labels" aria-labelledby="pami-labels-heading">
        <h2 id="pami-labels-heading">Label Design</h2>
        <ImagePairSlideshow title="PaMí front and back wine labels" pairs={labelPairs} size={labelSize} />
      </section>
      <div className="pami-description project-text"><ProjectParagraphs paragraphs={paragraphs} /></div>
      {mockups.map(image => <picture key={image.src} className="pami-bottles">
        <img {...image} sizes={bottleSizes} loading="lazy" decoding="async" draggable="false" />
      </picture>)}
    </div>
  </ProjectLayout>
}
