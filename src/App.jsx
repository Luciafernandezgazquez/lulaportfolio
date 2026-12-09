import Komvida from './pages/Komvida.jsx'
import Pami from './pages/Pami.jsx'
import Wilder from './pages/Wilder.jsx'
import PeterPan from './pages/PeterPan.jsx'
import OnBloom from './pages/OnBloom.jsx'
import Starbucks from './pages/Starbucks.jsx'
import Stap from './pages/Stap.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  if (/^\/projects\/komvida\/?$/.test(window.location.pathname)) return <Komvida />
  if (/^\/projects\/pami\/?$/.test(window.location.pathname)) return <Pami />
  if (/^\/projects\/wilder\/?$/.test(window.location.pathname)) return <Wilder />
  if (/^\/projects\/peter-pan\/?$/.test(window.location.pathname)) return <PeterPan />
  if (/^\/projects\/on-bloom\/?$/.test(window.location.pathname)) return <OnBloom />
  if (/^\/projects\/starbucks\/?$/.test(window.location.pathname)) return <Starbucks />
  if (/^\/projects\/stap\/?$/.test(window.location.pathname)) return <Stap />
  if (/^\/projects\/?$/.test(window.location.pathname)) return <Projects />
  return /^\/about\/?$/.test(window.location.pathname) ? <About /> : <Home />
}
