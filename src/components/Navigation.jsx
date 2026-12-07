import './Navigation.css'

const portfolioLinks = [{ label: 'About', href: '/about' }, { label: 'Projects', href: '/projects' }]

export default function Navigation({ links = portfolioLinks, currentPath }) {
  return (
    <nav className="portfolio-nav" aria-label="Main navigation">
      {links.map(({ label, href }) => (
        <a
          key={label}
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
