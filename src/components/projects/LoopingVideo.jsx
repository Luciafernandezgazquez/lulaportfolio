import { useEffect, useRef, useState } from 'react'

const REDUCED = '(prefers-reduced-motion: reduce)'

// Silent, endlessly looping video with no controls. Autoplay needs the video muted, and iOS
// also needs the muted attribute itself, which React does not write, so it is set directly.
// Visitors who prefer reduced motion see a still image instead.
export default function LoopingVideo({ className, src, width, height, poster, still, label }) {
  const video = useRef(null)
  const [reduced, setReduced] = useState(() => matchMedia(REDUCED).matches)

  useEffect(() => {
    const query = matchMedia(REDUCED)
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const element = video.current
    if (!element) return
    element.muted = true
    element.defaultMuted = true
    element.setAttribute('muted', '')
    element.play().catch(() => {})
  }, [reduced])

  if (reduced) return <img className={className} {...still} alt={label} draggable="false" />
  return <video ref={video} className={className} src={src} width={width} height={height} poster={poster}
    autoPlay muted loop playsInline preload="auto" disablePictureInPicture disableRemotePlayback
    aria-label={label} />
}
