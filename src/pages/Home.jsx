import LanguageSwitch from '../components/LanguageSwitch.jsx'
import Navigation from '../components/Navigation.jsx'
import RotatingArtwork from '../components/RotatingArtwork.jsx'
import Typewriter from '../components/Typewriter.jsx'
import { useText } from '../i18n/index.js'
import './Home.css'

const names = ['Lucía Fernandez', 'Lula', 'Lu']

export default function Home() {
  const t = useText().home
  return (
    <main className="home">
      <div className="home-top">
        <LanguageSwitch />
        <Navigation />
      </div>
      <RotatingArtwork />
      <div className="home-bottom">
        <h1 className="home-intro" aria-label={`${t.hi}, ${t.im} ${names[0]}`}>
          {t.hi}<br />{t.im} <Typewriter names={names} />
        </h1>
        <div className="home-year"><time dateTime="2026">2026</time></div>
      </div>
    </main>
  )
}
