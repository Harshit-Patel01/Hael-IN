import { useRef, type ReactNode } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../gsap/motion'
import '../styles/Section.css'

interface SectionProps {
  id: string
  index: string
  label: string
  title: ReactNode
  variant?: 'expo' | 'power' | 'back' | 'circ' | 'inout' | 'settle'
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
      // Subtle entrance motion that never leaves off-screen sections blank (opacity: 0)
      const rule = root.current?.querySelector('.section__rule')
      if (rule) {
        gsap.from(rule, {
          scaleX: 0.2,
          transformOrigin: '0 50%',
          duration: 0.6,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: root.current, start: 'top 90%', once: true },
        })
      }

      if (titleRef.current) {
        gsap.from(titleRef.current, {
          y: 16,
          duration: 0.55,
          ease: EASE[variant] || 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: root.current, start: 'top 92%', once: true },
        })
      }

      const rows = gsap.utils.toArray<HTMLElement>('[data-reveal]', root.current)
      if (rows.length) {
        ScrollTrigger.batch(rows, {
          trigger: root.current,
          start: 'top 92%',
          once: true,
          onEnter: (els) =>
            gsap.from(els, {
              y: 18,
              duration: 0.55,
              ease: 'power3.out',
              stagger: 0.06,
              clearProps: 'transform',
              overwrite: true,
            }),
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
            <span className="idx-chip">{index}</span>
            <span className="label label--red">{label}</span>
          </div>
          <h2 ref={titleRef} className="section__title" data-split="heading">{title}</h2>
          {lede && <p className="body-text section__lede">{lede}</p>}
        </header>

        <div className="section__rule rule" aria-hidden="true" />

        {aside && <div className="section__aside">{aside}</div>}
        {children && <div className="section__body">{children}</div>}
      </div>
    </section>
  )
}

export default Section
