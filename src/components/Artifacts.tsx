import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../gsap/motion'

/**
 * Printer's registration crosses + the toggleable column grid.
 * These are the artifacts that make the layout legible AS a layout —
 * and they cost nothing at rest.
 */
const Artifacts = () => {
  const root = useRef<HTMLDivElement>(null)
  const [grid, setGrid] = useState(false)

  // 'G' toggles the grid overlay. Purely a dev/art-direction affordance.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'g' && e.key !== 'G') return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /input|textarea|select/i.test(t.tagName))) return
      setGrid((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useGSAP(() => {
    // Scroll progress as a scrubbed scaleX. A scroll event listener would
    // run unthrottled on the main thread; this runs on the GSAP ticker.
    gsap.fromTo(
      '.progress-rule',
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      },
    )
  }, { scope: root })

  return (
    <div ref={root}>
      <span className="regmark regmark--tl" aria-hidden="true" />
      <span className="regmark regmark--tr" aria-hidden="true" />
      <span className="regmark regmark--bl" aria-hidden="true" />
      <span className="regmark regmark--br" aria-hidden="true" />

      <div className="grid-overlay" data-on={grid} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="progress-rule" aria-hidden="true" />
    </div>
  )
}

export default Artifacts
