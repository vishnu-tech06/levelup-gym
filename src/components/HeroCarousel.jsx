import { useEffect, useState } from 'react'

/**
 * Auto-scrolling image banner: crossfades between hero images on a timer,
 * pausable on hover, with clickable dots for manual control.
 */
export default function HeroCarousel({ images, interval = 4000 }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || images.length <= 1) return
    const id = setInterval(() => {
      setActive((i) => (i + 1) % images.length)
    }, interval)
    return () => clearInterval(id)
  }, [paused, images.length, interval])

  return (
    <div
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <div key={img.src} className={`hero-carousel-slide ${i === active ? 'active' : ''}`}>
          <img src={img.src} alt={img.alt} />
        </div>
      ))}
      <div className="hero-carousel-dots">
        {images.map((img, i) => (
          <button
            key={img.src}
            className={i === active ? 'active' : ''}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  )
}
