import { useProject } from '../data/projects.js'
import { useText } from '../i18n/index.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import Cup3D from '../components/projects/Cup3D.jsx'
import './Starbucks.css'


// Wide screens show the hero as one image; narrow screens rebuild the same row from the three
// posters, each as wide as its shape needs so all three share one height. A blank
// source for the hidden layout stops the browser downloading images it will not show.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
const NARROW = '(max-width: 760px)'
const WIDE = '(min-width: 761px)'

export default function Starbucks() {
  const project = useProject('starbucks')
  const { year, hero, posters, cups, cupPrint, wall, illustrations, paragraphs } = project.content
  const t = useText().projects['starbucks']
  return <ProjectLayout project={project}>
    <div className="starbucks-content project-content">
      <picture className="starbucks-hero">
        <source media={NARROW} srcSet={BLANK} />
        <img {...hero} fetchPriority="high" draggable="false" />
      </picture>
      <div className="starbucks-posters">
        {posters.map(poster => <picture key={poster.src} style={{ flexGrow: poster.width / poster.height }}>
          <source media={WIDE} srcSet={BLANK} />
          <img {...poster} draggable="false" />
        </picture>)}
      </div>
      <div className="starbucks-intro">
        <Cup3D className="starbucks-cups" printSrc={cupPrint} fallback={cups}
          label={t.cupLabel} />
        <div className="starbucks-text">
          <div className="starbucks-description project-text"><ProjectParagraphs paragraphs={paragraphs} /></div>
          <time className="project-year" dateTime={String(year)}>{year}</time>
        </div>
      </div>
      <img className="starbucks-wall" {...wall} loading="lazy" draggable="false" />
      <div className="starbucks-illustrations">
        {illustrations.map(illustration =>
          <img key={illustration.src} {...illustration} loading="lazy" draggable="false" />)}
      </div>
    </div>
  </ProjectLayout>
}
