import Navigation from './Navigation.jsx'

export default function PortfolioHeader({ currentPath }) {
  return <header className="about-header">
    <a className="about-logo" href="/" aria-label="Home">
      <img src="/images/CIRCLE_HOME.png" width="2000" height="1333" alt="" />
    </a>
    <Navigation currentPath={currentPath} />
  </header>
}
