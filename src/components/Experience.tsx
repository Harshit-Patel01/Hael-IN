import { useRef } from 'react'
import { gsap, SplitText, useGSAP, D, S, split } from '../gsap/motion'
import Section from './Section'
import '../styles/Experience.css'

const EXPERIENCE = [
  {
    year: '2024 — 2028',
    title: 'B.Tech in CSE — AI',
    org: 'KIET Group of Institutions',
    place: 'Ghaziabad',
    desc: 'Specialising in Artificial Intelligence and Computer Science. Architecting scalable intelligent systems, researching neural network optimisation, and mastering advanced algorithmic problem-solving.',
    tech: ['Deep Learning', 'IoT', 'Algorithms'],
    type: 'Education',
  },
  {
    year: '2022 — 2023',
    title: 'Intermediate (XII)',
    org: 'Sacred Hearts School',
    place: 'Bareilly',
    desc: 'A rigorous analytical foundation in core sciences and advanced mathematics. Disciplined methodologies for complex problem decomposition and abstract thinking.',
    tech: ['Physics', 'Mathematics', 'Computer Science', 'Analytical Logic'],
    type: 'Education',
  },
]

const Experience = () => {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!root.current) return

      // No nested gsap.context() here — useGSAP already provides one, scoped
      // and auto-reverted. Wrapping again and handing it a ref object is what
      // produced "Invalid scope" / "querySelectorAll is not a function".

      // The vertical rail writes itself downward as you descend — the one
      // place `chars` is unambiguously right, because the axis IS vertical
      // so kerning impact is nil, and the stagger order follows the label's
      // own reading direction.
      gsap.utils.toArray<HTMLElement>('.tl-rail', root.current).forEach((rail) => {
        const s = SplitText.create(rail, { ...split.vertical, charsClass: 'char' })
        gsap.from(s.chars, {
          opacity: 0,
          duration: D.fade,
          // ease:'none' because this is scrubbed — the scroll IS the easing
          ease: 'none',
          stagger: 0.04,
          scrollTrigger: {
            trigger: root.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.8,
          },
        })
      })

      // A red progress rail fills as the timeline scrolls — scrubbed, so it
      // reverses for free when you scroll back up
      gsap.fromTo(
        '.tl-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: '50% 0%',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.5,
          },
        },
      )

      // Each entry's year gets a mechanical char reveal — distinct from
      // every other text treatment on the page
      gsap.utils.toArray<HTMLElement>('[data-digits]', root.current).forEach((el) => {
        const s = SplitText.create(el, { ...split.chars, charsClass: 'char' })
        gsap.from(s.chars, {
          opacity: 0,
          yPercent: 40,
          duration: D.block,
          ease: 'mech',
          stagger: S.char * 1.5,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <Section
      id="experience"
      index="03"
      label="Journey"
      variant="back"
      title={<>Time&shy;line</>}
      lede="Where the time went. An education that is still running, and the groundwork underneath it."
    >
      <div ref={root} className="tl">
        <div className="tl__spine" aria-hidden="true">
          <span className="tl-progress" />
        </div>

        <ol className="tl__list">
          {EXPERIENCE.map((e, i) => (
            <li key={e.year} className="tl__item" data-reveal>
              <div className="tl__marker">
                <span className="idx-chip">{String(i + 1).padStart(2, '0')}</span>
              </div>

              <div className="tl__body">
                <div className="tl__head">
                  <span className="tl__year-badge index" data-digits>{e.year}</span>
                  <span className="tl__type label">{e.type}</span>
                </div>

                <h3 className="tl__title">{e.title}</h3>
                <p className="tl__org">
                  {e.org} <span aria-hidden="true">—</span> {e.place}
                </p>
                <p className="tl__desc" data-body>{e.desc}</p>
                <ul className="tags">
                  {e.tech.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <p className="tl-rail vlabel" aria-hidden="true">
          Journey — 2022 to 2028 and counting
        </p>
      </div>
    </Section>
  )
}

export default Experience
