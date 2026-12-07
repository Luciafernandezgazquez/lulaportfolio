import { useEffect, useState, useSyncExternalStore } from 'react'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (notify) => {
  reducedMotion.addEventListener('change', notify)
  return () => reducedMotion.removeEventListener('change', notify)
}
const prefersReducedMotion = () => reducedMotion.matches

const fullNamePause = 1800
const betweenNamesPause = 350

function AnimatedName({ names }) {
  const [text, setText] = useState(names[0])

  useEffect(() => {
    let index = 0
    let length = names[0].length
    let timer = window.setTimeout(erase, fullNamePause)

    function erase() {
      length -= 1
      setText(names[index].slice(0, length))
      if (length === 0) {
        index = (index + 1) % names.length
        timer = window.setTimeout(type, betweenNamesPause)
        return
      }

      timer = window.setTimeout(erase, 60)
    }

    function type() {
      length += 1
      setText(names[index].slice(0, length))
      timer = length === names[index].length
        ? window.setTimeout(erase, fullNamePause)
        : window.setTimeout(type, 90)
    }

    return () => window.clearTimeout(timer)
  }, [names])

  return <span className="typewriter-text">{text}</span>
}

export default function Typewriter({ names }) {
  const staticName = useSyncExternalStore(subscribe, prefersReducedMotion)
  return (
    <span className="typewriter" aria-hidden="true">
      <span className="typewriter-reserve">{names[0]}</span>
      {staticName ? <span>{names[0]}</span> : <AnimatedName names={names} />}
    </span>
  )
}
