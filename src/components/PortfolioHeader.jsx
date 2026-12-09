import Navigation from './Navigation.jsx'
import { useText } from '../i18n/index.js'
import './PortfolioHeader.css'

// Both logos sit in the DOM from the start, so the inverse one is already loaded before the first hover.
const LOGO_SIZES = 'clamp(44px, 3.61vw, 64px)'
const logoSrcSet = name => `/images/logo/${name}-160.png 160w, /images/logo/${name}-320.png 320w`

export default function PortfolioHeader({ currentPath }) {
  const t = useText().nav
  return <header className="site-header">
    <a className="site-logo" href="/" aria-label={t.home}>
      <img src="/images/logo/circle-160.png" srcSet={logoSrcSet('circle')} sizes={LOGO_SIZES}
        width="160" height="160" alt="" />
      <img className="site-logo-inverse" src="/images/logo/circle-inverse-160.png"
        srcSet={logoSrcSet('circle-inverse')} sizes={LOGO_SIZES} width="160" height="160" alt="" />
    </a>
    <Navigation currentPath={currentPath} />
  </header>
}
