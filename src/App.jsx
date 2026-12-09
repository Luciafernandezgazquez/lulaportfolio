import { useEffect } from 'react'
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
import NotFound from './pages/NotFound.jsx'
import { useText } from './i18n/index.js'

// Path → page. The key also picks the page's title and description (seo in src/i18n).
const routes = {
  '/': ['home', Home],
  '/about': ['about', About],
  '/projects': ['projects', Projects],
  '/projects/komvida': ['komvida', Komvida],
  '/projects/pami': ['pami', Pami],
  '/projects/wilder': ['wilder', Wilder],
  '/projects/peter-pan': ['peter-pan', PeterPan],
  '/projects/on-bloom': ['on-bloom', OnBloom],
  '/projects/starbucks': ['starbucks', Starbucks],
  '/projects/stap': ['stap', Stap],
}

const path = window.location.pathname.replace(/(.)\/+$/, '$1').replace(/^\/index\.html$/, '/')
const [routeKey, Page] = routes[path] ?? ['notFound', NotFound]

function setMeta(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = name
    document.head.append(tag)
  }
  tag.content = content
}

export default function App() {
  const { title, description } = useText().seo[routeKey]
  useEffect(() => {
    document.title = title
    setMeta('description', description)
  }, [title, description])
  return <Page />
}
