import { useText } from '../i18n/index.js'
import './Navigation.css'

export default function Navigation({ currentPath }) {
  const t = useText().nav
  const links = [{ label: t.about, href: '/about' }, { label: t.projects, href: '/projects' }]
  return (
    <nav className="portfolio-nav" aria-label={t.label}>
      {links.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          aria-current={href && href === currentPath ? 'page' : undefined}
          role={href ? undefined : 'link'}
          aria-disabled={href ? undefined : true}
          tabIndex={href ? undefined : 0}
        >
          <span aria-hidden="true" className="nav-reserve">{label}</span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
