import { useEffect, useRef, useState } from 'react'
import ProjectMedia from './ProjectMedia'

// Both views come from the supplied screenshot. The detail is not a
// fabricated second product screen or a simulated checkout.
const VIEWS = [
  { title: 'Open Skepped', copy: 'The visitor lands on the sneaker storefront. Premium brands and new arrivals lead the page.', caption: 'Skepped. Existing storefront screen.', src: '/skepped.png', width: 705, height: 644 },
  { title: 'Choose a collection', copy: 'The visitor can choose “Shop Now” or “New Arrivals”. Both actions are visible in the supplied screen.', caption: 'Skepped. Action detail from the same screen.', src: '/skepped-actions.png', width: 705, height: 644 },
]

export default function SkeppedStory() {
  const root = useRef<HTMLOListElement>(null)
  const manualSelection = useRef(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (manualSelection.current) return
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.step))
    }, { rootMargin: '-25% 0px -35% 0px', threshold: [0, 0.25, 0.5, 0.75] })
    root.current?.querySelectorAll('li').forEach((step) => observer.observe(step))
    const resumeScrollSelection = () => { manualSelection.current = false }
    const onKey = (event: KeyboardEvent) => {
      if (['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End', ' '].includes(event.key)) resumeScrollSelection()
    }
    window.addEventListener('wheel', resumeScrollSelection, { passive: true })
    window.addEventListener('touchmove', resumeScrollSelection, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      observer.disconnect()
      window.removeEventListener('wheel', resumeScrollSelection)
      window.removeEventListener('touchmove', resumeScrollSelection)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const view = VIEWS[active]
  return (
    <div className="skepped-story grid-12">
      <div className="skepped-story__steps">
        <ol ref={root} className="plain-steps">
          {VIEWS.map((step, index) => (
            <li key={step.title} data-step={index} data-current={active === index}>
              <h4>
                <button type="button" onClick={() => { manualSelection.current = true; setActive(index) }} aria-pressed={active === index} aria-controls="skepped-screen">
                  {step.title}
                </button>
              </h4>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
        <p className="content-gap">Case-study gap: checkout screens, task duration, previous tooling, and a named customer need owner confirmation.</p>
      </div>
      <div id="skepped-screen" className="skepped-story__screen" aria-live="polite">
        <ProjectMedia key={view.src} src={view.src} alt={view.caption} width={view.width} height={view.height} caption={view.caption} href="https://skepped.applepiee.com" />
      </div>
    </div>
  )
}
