import Navigation from '../components/Navigation.jsx'
import './About.css'

export default function About() {
  return (
    <main className="about" aria-label="About Lucía Fernandez">
      <header className="about-header">
        <a className="about-logo" href="/" aria-label="Home">
          <img src="/images/CIRCLE_HOME.png" alt="" width="2000" height="1333" />
        </a>
        <Navigation currentPath="/about" />
      </header>
      <div className="about-bio">
        <p>Hi again! I’m Lucia, a third-year Graphic Design and Multimedia student currently on <span className="about-place">Erasmus in Antwerp.</span></p>
        <p>Growing up between Spain and Canada gave me the opportunity to experience different cultures and perspectives, shaping the way I see the world and approach creativity.</p>
        <p>I've always had a mind full of ideas, and design has become my way of exploring and communicating them visually. Throughout my studies, I've completed two summer internships, gaining experience in branding, digital design and the creative industry. <span className="about-sentence">I'm constantly</span> looking for new ways to experiment, learn and grow as a designer.</p>
      </div>
      <a className="about-cv" href="/CV_LUCIA_FERNANDEZ.pdf" target="_blank" rel="noopener" aria-label="Open CV (PDF, new tab)">CV</a>
    </main>
  )
}
