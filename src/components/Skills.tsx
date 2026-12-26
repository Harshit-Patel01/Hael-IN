import { useRef } from 'react'
import { gsap, useGSAP, D } from '../gsap/motion'
import Section from './Section'

const CATEGORIES = [
  {
    name: 'Cloud & DevOps',
    n: '01',
    desc: 'Automated infrastructure, container orchestration, and CI/CD pipelines.',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'Terraform', 'CI/CD', 'Azure'],
  },
  {
    name: 'Backend & Systems',
    n: '02',
    desc: 'Robust server-side architecture, distributed logic, and data layers.',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Supabase', 'Express', 'Redis'],
  },
  {
    name: 'Sys Ops & Architecture',
    n: '03',
    desc: 'Resilient system design, cloud security, and event-driven patterns.',
    skills: ['System Design', 'Microservices', 'Event-Driven', 'Cloud Security', 'IoT', 'REST'],
  },
  {
    name: 'Frontend',
    n: '04',
    desc: 'Responsive, performant, accessible interfaces.',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'GSAP'],
  },
]

const Skills = () => {
  const listRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const list = listRef.current
      const bg = bgRef.current
      if (!list || !bg) return
      if (window.matchMedia('(pointer: coarse)').matches) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      // ONE shared highlight element for the whole list. quickTo keeps it
      // in sync with the pointer regardless of how many rows there are.
      const yTo = gsap.quickTo(bg, 'y', { duration: D.block, ease: 'prod-std' })
      const hTo = gsap.quickTo(bg, 'height', { duration: D.block, ease: 'prod-std' })

      let active: HTMLElement | null = null

      const onEnter = (row: HTMLElement) => {
        if (row === active) return
        active = row
        const r = row.getBoundingClientRect()
        const lr = list.getBoundingClientRect()
        yTo(r.top - lr.top)
        hTo(r.height)
        list.dataset.active = 'true'
      }

      const onLeave = () => {
        active = null
        list.dataset.active = 'false'
      }

      const enterHandlers: Array<() => void> = []
      gsap.utils.toArray<HTMLElement>('.row', list).forEach((row) => {
        const enter = () => onEnter(row)
        row.addEventListener('pointerenter', enter)
        row.addEventListener('pointerleave', onLeave)
        enterHandlers.push(() => row.removeEventListener('pointerenter', enter))
      })

      return () => {
        enterHandlers.forEach((off) => off())
        gsap.killTweensOf(bg)
      }
    },
    { scope: listRef },
  )

  return (
    <Section
      id="skills"
      index="02"
      label="Capabilities"
      variant="power"
      title={<>Skills &amp; <em>Tech</em></>}
      lede="A curated stack of technologies I use to build scalable cloud infrastructure and resilient digital products — from kernel configurations up to the browser."
      aside={
        <p className="vlabel section__vrail" aria-hidden="true">
          Capabilities — 02
        </p>
      }
    >
      <div ref={listRef} className="rows" data-active="false">
        <div ref={bgRef} className="rows__bg" aria-hidden="true" />
        {CATEGORIES.map((c) => (
          <article key={c.n} className="row row--skill" data-reveal data-cursor={c.n}>
            <div className="row__head">
              <span className="row__idx">{c.n}</span>
              <h3 className="row__title">{c.name}</h3>
              <span className="row__meta">{c.skills.length} tools</span>
            </div>
            <p className="row__desc">{c.desc}</p>
            <ul className="tags">
              {c.skills.map((s) => (
                <li key={s} className="tag">{s}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Skills
