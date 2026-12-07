import Navigation from '../components/Navigation.jsx'
import RotatingArtwork from '../components/RotatingArtwork.jsx'
import Typewriter from '../components/Typewriter.jsx'
import './Home.css'

const names = ['Lucía Fernandez', 'Lula', 'Lu']

export default function Home() {
  return (
    <main className="home">
      <Navigation />
      <RotatingArtwork />
      <div className="home-bottom">
        <h1 className="home-intro" aria-label={`Hi, I’m ${names[0]}`}>
          Hi<br />I’m <Typewriter names={names} />
        </h1>
        <div className="home-year"><time dateTime="2026">2026</time></div>
      </div>
    </main>
  )
}
