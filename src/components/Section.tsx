import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP, D, S, split } from '../gsap/motion'
import '../styles/Section.css'

interface SectionProps {
  id: string
  index: string
  label: string
  title: ReactNode
/** Per-section rhythm. Same technique, different timing — so scrolling
   *  never feels repetitive without the grammar ever breaking. */
  variant?: 'expo' | 'power' | 'back' | 'circ' | 'inout' | 'settle'
  /** Compact treatment: fits one screen without scrolling. */
  tight?: boolean
  lede?: ReactNode
  children?: ReactNode
  aside?: ReactNode
}

const EASE = {
  expo: 'poster',
  power: 'power4.out',
  back: 'back.out(1.4)',
  circ: 'circ.out',
  inout: 'settle',
  settle: 'settle',
} as const

const Section = ({
  id,
  index,
  label,
  title,
  variant = 'expo',
  tight = false,
  lede,
  children,
  aside,
}: SectionProps) => {
  const root = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useGSAP(
    () => {
      // No nested gsap.context() � useGSAP already provides one, scoped and
      // auto-reverted. Nesting again and passing a ref object is what caused
      // the 'Invalid scope' / 'querySelectorAll is not a function' crash.

        // 1. Section rule sweeps in smoothly across the grid
        const rule = root.current?.querySelector('.section__rule')
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: '0 50%',
              duration: 0.8,
              ease: 'expo.out',
              scrollTrigger: { trigger: root.current, start: 'top 84%', once: true },
            },
          )
        }

        // 2. Section meta (index chip + label) slides in
        const meta = root.current?.querySelector('.section__meta')
        if (meta) {
          gsap.fromTo(
            meta,
            { opacity: 0, x: -16 },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
            },
          )
        }

        // 3. Title — mask reveal on lines with per-section dynamic ease
        if (titleRef.current) {
          SplitText.create(titleRef.current, {
            ...split.lines,
            onSplit(self) {
              return gsap.fromTo(
                self.lines,
                { yPercent: 110, opacity: 0 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.85,
                  ease: EASE[variant] || 'power3.out',
                  stagger: 0.08,
                  scrollTrigger: { trigger: root.current, start: 'top 82%', once: true },
                },
              )
            },
          })
        }

        // 4. Lede copy — smooth word stagger entrance (Awwwards typographic reveal)
        gsap.utils.toArray<HTMLElement>('[data-body]', root.current).forEach((p) => {
          const s = SplitText.create(p, { ...split.words, wordsClass: 'word' })
          gsap.fromTo(
            s.words,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              stagger: 0.018,
              scrollTrigger: { trigger: p, start: 'top 88%', once: true },
            },
          )
        })

        // 5. Rows, cards, timeline items — staggered entrance
        const rows = gsap.utils.toArray<HTMLElement>('[data-reveal]', root.current)
        if (rows.length) {
          ScrollTrigger.batch(rows, {
            trigger: root.current,
            start: 'top 84%',
            onEnter: (els) =>
              gsap.fromTo(
                els,
                { y: 28, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.75,
                  ease: 'power3.out',
                  stagger: 0.08,
                  overwrite: true,
                },
              ),
          })
        }
    },
    { scope: root },
  )

  return (
    <section ref={root} id={id} className={tight ? 'section section--tight' : 'section'}>
      <div className="container">
        <header className="section__head">
          <div className="section__meta">
            <span className="idx-chip" data-reveal>{index}</span>
            <span className="label label--red" data-chars>{label}</span>
          </div>
          <h2 ref={titleRef} className="section__title" data-split="heading">{title}</h2>
          {lede && <p className="body-text section__lede" data-body>{lede}</p>}
        </header>

        <div className="section__rule rule" aria-hidden="true" />

        {aside && <div className="section__aside">{aside}</div>}
        {children && <div className="section__body">{children}</div>}
      </div>
    </section>
  )
}

export default Section
