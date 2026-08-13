import { useEffect, useState } from 'react'

/**
 * Cycles through a list of words, flipping each new word in with a
 * transform + fade animation. Used for the "auto text transformation"
 * effect in the hero headline.
 */
export default function RotatingText({ words, interval = 2200, className = '' }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (words.length <= 1) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length)
    }, interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  return (
    <span className="rotating-text-wrap">
      <span key={index} className={`rotating-text-item ${className}`}>
        {words[index]}
      </span>
    </span>
  )
}
