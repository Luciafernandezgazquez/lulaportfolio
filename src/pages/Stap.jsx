import { projects } from '../data/projects.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import LoopingVideo from '../components/projects/LoopingVideo.jsx'
import './Stap.css'

const project = projects.find(({ id }) => id === 'stap')
const { year, categories, hero, video, configurator, paragraphs } = project.content

export default function Stap() {
  return <ProjectLayout project={project} categories={categories}>
    <div className="stap-content project-content">
      <img className="stap-hero" {...hero} fetchPriority="high" draggable="false" />
      <time className="stap-year project-year" dateTime={String(year)}>{year}</time>
      <div className="stap-intro">
        <a className="stap-video-link" href={configurator.href} target="_blank" rel="noopener noreferrer"
          aria-label={configurator.label}>
          <LoopingVideo className="stap-video" {...video} />
        </a>
        <div className="stap-description project-text"><ProjectParagraphs paragraphs={paragraphs} /></div>
      </div>
    </div>
  </ProjectLayout>
}
