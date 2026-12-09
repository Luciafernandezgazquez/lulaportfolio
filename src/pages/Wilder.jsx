import { useProject } from '../data/projects.js'
import { useText } from '../i18n/index.js'
import ProjectLayout, { ProjectParagraphs } from '../components/projects/ProjectLayout.jsx'
import ProjectSlideshow from '../components/projects/ProjectSlideshow.jsx'
import CrossfadeSlideshow from '../components/projects/CrossfadeSlideshow.jsx'
import './Wilder.css'


function SectionTitle({ id, children }) {
  return <h2 id={id} className={`wilder-title ${id}`}><span>{children}</span><span className="wilder-rule" aria-hidden="true" /></h2>
}

export default function Wilder() {
  const project = useProject('wilder')
  const { year, categories, hero, poster, socialMockup, slides, spatialSlide, sketches, aiImages, legend, floorPlan, paragraphs } = project.content
  const t = useText().projects['wilder']
  return <ProjectLayout project={project} categories={categories}>
    <div className="wilder-content project-content">
      <img className="wilder-hero" {...hero} fetchPriority="high" draggable="false" />

      <div className="wilder-intro">
        <img className="wilder-poster" {...poster} loading="lazy" draggable="false" />
        <div className="wilder-intro-text">
          <div className="wilder-description project-text"><ProjectParagraphs paragraphs={paragraphs} /></div>
          <time className="project-year" dateTime={String(year)}>{year}</time>
          <img className="wilder-social" {...socialMockup} loading="lazy" draggable="false" />
        </div>
      </div>

      <div className="wilder-slides">
        <ProjectSlideshow title={t.slideshowTitle} slides={slides} />
        <img {...spatialSlide} loading="lazy" draggable="false" />
      </div>

      <div className="wilder-research">
        <section className="wilder-sketches" aria-labelledby="wilder-sketches-title">
          <SectionTitle id="wilder-sketches-title">{t.sketchesTitle}</SectionTitle>
          <div className="wilder-sketch-board">
            {sketches.map(sketch => <figure key={sketch.src} className="wilder-sketch" data-corner={sketch.corner}
              style={{ '--left': sketch.left, '--top': sketch.top, '--size': sketch.size, '--dot': sketch.zone.color }}>
              <img src={sketch.src} alt={sketch.alt} width={sketch.width} height={sketch.height} loading="lazy" draggable="false" />
              <span className="wilder-dot" title={sketch.zone.label} aria-hidden="true" />
            </figure>)}
          </div>
        </section>
        <section className="wilder-ai" aria-labelledby="wilder-ai-title">
          <SectionTitle id="wilder-ai-title">{t.aiTitle}</SectionTitle>
          <CrossfadeSlideshow title={t.aiSlideshowTitle} images={aiImages} />
        </section>
      </div>

      <section className="wilder-floor" aria-labelledby="wilder-floor-title">
        <SectionTitle id="wilder-floor-title">{t.floorPlanTitle}</SectionTitle>
        <div className="wilder-floor-body">
          <ul className="wilder-legend" aria-label={t.legendLabel}>
            {legend.map(zone => <li key={zone.color} style={{ '--dot': zone.color }}>
              <span className="wilder-dot" aria-hidden="true" />{zone.label}
            </li>)}
          </ul>
          <img className="wilder-floor-plan" {...floorPlan} loading="lazy" draggable="false" />
        </div>
      </section>
    </div>
  </ProjectLayout>
}
