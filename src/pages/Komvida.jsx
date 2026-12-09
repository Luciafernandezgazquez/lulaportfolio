import { useProject } from '../data/projects.js'
import { useText } from '../i18n/index.js'
import ProjectLayout, { ProjectDescription } from '../components/projects/ProjectLayout.jsx'
import ProjectSlideshow from '../components/projects/ProjectSlideshow.jsx'
import './Komvida.css'


export default function Komvida() {
  const project = useProject('komvida')
  const { slides, mockups, paragraphs, year } = project.content
  const t = useText().projects['komvida']
  return <ProjectLayout project={project}>
    <ProjectSlideshow title={t.slideshowTitle} slides={slides} />
    <div className="project-image-grid">
      <img {...mockups[0]} />
      <ProjectDescription paragraphs={paragraphs} year={year} />
      {mockups.slice(1).map(mockup => <img key={mockup.src} {...mockup} loading="lazy" />)}
    </div>
  </ProjectLayout>
}
