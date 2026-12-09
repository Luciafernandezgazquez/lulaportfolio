import { useProject } from '../data/projects.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import LoopingVideo from '../components/projects/LoopingVideo.jsx'
import './Stap.css'


export default function Stap() {
  const project = useProject('stap')
  const { year, categories, hero, video, configurator, paragraphs } = project.content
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
