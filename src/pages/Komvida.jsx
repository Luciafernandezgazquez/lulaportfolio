import { projects } from '../data/projects.js'
import ProjectLayout, { ProjectDescription } from '../components/projects/ProjectLayout.jsx'
import ProjectSlideshow from '../components/projects/ProjectSlideshow.jsx'
import './Komvida.css'

const project = projects.find(({ id }) => id === 'komvida')
const { slides, mockups, paragraphs, year } = project.content

export default function Komvida() {
  return <ProjectLayout project={project}>
    <ProjectSlideshow title="Komvida brand identity guidelines" slides={slides} />
    <div className="project-image-grid">
      <img {...mockups[0]} />
      <ProjectDescription paragraphs={paragraphs} year={year} />
      {mockups.slice(1).map(mockup => <img key={mockup.src} {...mockup} loading="lazy" />)}
    </div>
  </ProjectLayout>
}
