import { useEffect, useState } from 'react'

/**
 * Scrolling ticker banner that also auto-transforms its content:
 * every `interval` ms it swaps to the next phrase set with a fade-in,
 * while the marquee scroll animation keeps running continuously.
 */
export default function AutoScrollBanner({ sets, interval = 5000 }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (sets.length <= 1) return
    const id = setInterval(() => {
      setActive((i) => (i + 1) % sets.length)
    }, interval)
    return () => clearInterval(id)
  }, [sets.length, interval])

  const text = sets[active].join(' \u00A0\u2605\u00A0 ')

  return (
    <div className="ticker-strip">
      {/* key={active} remounts the track on each rotation, restarting the fade-in */}
      <div className="ticker-track" key={active}>
        <span>{text}</span>
        <span aria-hidden="true">{text}</span>
      </div>
    </div>
  )
}
