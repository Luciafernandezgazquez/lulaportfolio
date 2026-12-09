import { useText } from '../../i18n/index.js'
import { useEffect, useRef, useState } from 'react'
import './Cup3D.css'

const REDUCED = '(prefers-reduced-motion: reduce)'

function webglAvailable() {
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(context)
  } catch {
    return false
  }
}

// Interactive 3D cup that turns slowly and can be dragged to spin. Shows `fallback` (the static
// mockup) when WebGL is unavailable, the scene fails, or the visitor prefers reduced motion.
export default function Cup3D({ className, printSrc, fallback, label }) {
  const hint = useText().cup3d.hint
  const container = useRef(null)
  const [reduced, setReduced] = useState(() => matchMedia(REDUCED).matches)
  const [supported] = useState(webglAvailable)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const use3D = supported && !reduced && !failed

  useEffect(() => {
    const query = matchMedia(REDUCED)
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!use3D) return
    let cleanup
    let active = true
    import('./cupScene.js')
      .then(({ createCupScene }) => {
        if (!active) return
        cleanup = createCupScene(container.current, {
          printSrc,
          onReady: () => active && setReady(true),
          onFail: () => active && setFailed(true),
        })
      })
      .catch(() => active && setFailed(true))
    return () => {
      active = false
      cleanup?.()
      setReady(false)
    }
  }, [use3D, printSrc])

  if (!use3D) return <img className={className} {...fallback} loading="lazy" draggable="false" />
  return <div ref={container} className={`${className} cup-3d${ready ? ' is-ready' : ''}`}
    role="img" aria-label={`${label}. ${hint}`} tabIndex={0} />
}
