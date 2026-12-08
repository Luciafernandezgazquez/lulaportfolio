import Komvida from './pages/Komvida.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  if (/^\/projects\/komvida\/?$/.test(window.location.pathname)) return <Komvida />
  if (/^\/projects\/?$/.test(window.location.pathname)) return <Projects />
  return /^\/about\/?$/.test(window.location.pathname) ? <About /> : <Home />
}
