import About from './pages/About.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return /^\/about\/?$/.test(window.location.pathname) ? <About /> : <Home />
}
