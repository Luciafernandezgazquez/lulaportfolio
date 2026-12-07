const homeLinks = [{ label: 'About' }, { label: 'Projects' }]

export default function Navigation({ links = homeLinks }) {
  return (
    <nav className="home-nav" aria-label="Main navigation">
      {links.map(({ label, href }) => (
        <a
          key={label}
          href={href}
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
