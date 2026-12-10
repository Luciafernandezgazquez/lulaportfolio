import PortfolioHeader from '../components/PortfolioHeader.jsx'
import { useText } from '../i18n/index.js'
import './About.css'

// { place } starts on its own line on wide screens; { keep } never breaks across lines.
const renderPart = (part, i) => typeof part === 'string' ? part
  : part.place ? <span key={i} className="about-place">{part.place}</span>
  : <span key={i} className="about-sentence">{part.keep}</span>

export default function About() {
  const t = useText().about
  return (
    <main className="about" aria-label={t.label}>
      <PortfolioHeader currentPath="/about" />
      <div className="about-bio">
        {t.bio.map((paragraph, i) => <p key={i}>{paragraph.map(renderPart)}</p>)}
      </div>
      <a className="about-cv" href="/CV_LUCIA_FERNANDEZ.pdf?v=2" target="_blank" rel="noopener noreferrer"aria-label={t.cvLabel}>CV</a>
    </main>
  )
}
