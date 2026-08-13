import { useEffect, useRef, useState } from 'react'

/**
 * Animates a number from 0 up to `target` once the element scrolls into view.
 * `suffix` is appended after the number once counting finishes (e.g. "+").
 */
export function useCountUp(target, suffix = '', duration = 1200) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()

            function tick(now) {
              const progress = Math.min((now - startTime) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setValue(Math.round(target * eased))
              if (progress < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.4 }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [target, duration])

  return { ref, display: `${value.toLocaleString()}${suffix}` }
}
