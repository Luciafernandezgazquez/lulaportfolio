const portfolioLinks = [{ label: 'About', href: '/about' }, { label: 'Projects' }]

export default function Navigation({ links = portfolioLinks, currentPath }) {
  return (
    <nav className="home-nav" aria-label="Main navigation">
      {links.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          aria-current={href && href === currentPath ? 'page' : undefined}
          role={href ? undefined : 'link'}
          aria-disabled={href ? undefined : true}
          tabIndex={href ? undefined : 0}
        >
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
