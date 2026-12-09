import PortfolioHeader from '../components/PortfolioHeader.jsx'
import { useText } from '../i18n/index.js'
import '../components/projects/ProjectLayout.css'
import './NotFound.css'

// Shown for any address that isn't a page of the site.
export default function NotFound() {
  const t = useText().notFound
  return <main className="project-detail not-found">
    <PortfolioHeader />
    <div className="not-found-body">
      <p className="project-text">{t.message}</p>
      <a className="not-found-link" href="/projects" aria-label={t.backLabel}>{t.back}</a>
    </div>
  </main>
}
