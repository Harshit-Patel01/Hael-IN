import { useRef } from 'react'
import { gsap, useGSAP, D } from '../gsap/motion'
import Section from './Section'

interface Project {
  number: string
  title: string
  kicker: string
  description: string
  tags: string[]
  link?: string
  image: string
}

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'WebEl',
    kicker: 'Self-Hosted Edge PaaS',
    description:
      'Turns a Raspberry Pi or Linux host into a self-hosted PaaS — deploying GitHub apps into LXD containers behind Nginx, mDNS, and Cloudflare Tunnels.',
    tags: ['Go', 'Next.js', 'LXD', 'Nginx', 'Linux'],
    link: 'https://github.com/Harshit-Patel01/WebEl',
    image: '/webel.png',
  },
  {
    number: '02',
    title: 'Global Noida',
    kicker: 'Client Production Platform',
    description:
      'Production real estate brokerage platform built for Global Noida, serving commercial and residential listings and deal inquiries across Noida and NCR.',
    tags: ['TypeScript', 'Next.js', 'React', 'Client Work'],
    link: 'https://globalnoida.com',
    image: '/globalnoida.png',
  },
  {
    number: '03',
    title: 'Vaayu',
    kicker: 'Urban Air Quality & Exposure',
    description:
      'Winter smog assistant pairing deterministic particulate exposure modeling with grounded Gemini daily routines and live Open-Meteo telemetry.',
    tags: ['Next.js', 'TypeScript', 'Gemini AI', 'Vitest'],
    link: 'https://vaayu-flax.vercel.app',
    image: '/vaayu.png',
  },
  {
    number: '04',
    title: 'AI Evaluator',
    kicker: 'AI Grading, Real Results',
    description:
      'Intelligent answer sheet evaluation that leverages AI/ML to automatically grade student exam papers.',
    tags: ['TypeScript', 'NodeJS', 'React', 'Docker', 'PostgreSQL'],
    link: 'https://github.com/Harshit-Patel01/AI-Evaluator',
    image: '/evaluator.png',
  },
  {
    number: '05',
    title: 'Skepped',
    kicker: 'Buy Sneakers, Not Hassles',
    description:
      'A premium sneaker storefront carrying the world’s most popular brands, built for speed and checkout clarity.',
    tags: ['TypeScript', 'React', 'NodeJS', 'Supabase'],
    link: 'https://skepped.applepiee.com',
    image: '/skepped.png',
  },
  {
    number: '06',
    title: 'Room Finder',
    kicker: 'Simplify Your Search',
    description:
      'Roommate matching that narrows compatible housemates down by location, budget and living habits.',
    tags: ['TypeScript', 'React', 'NodeJS', 'Supabase'],
    image: '/roommate.png',
  },
  {
    number: '07',
    title: 'Secure Exam Exploit',
    kicker: 'Finding Flaws, Building Strength',
    description:
      'A security weakness in secure exam tooling that allowed escaping the locked environment and sharing answers in real time.',
    tags: ['C++', 'Python', 'Electron', 'DLL Injection'],
    link: 'https://github.com/Harshit-Patel01/CodeTantra-Vulnerability',
    image: '/exploit.png',
  },
]

const Work = () => {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!root.current) return
      const offs: Array<() => void> = []

      // useGSAP already supplies a scoped, auto-reverted context.

        // Each card's frame opens from its own edge, on a typeset stagger.
        // The image starts counter-scaled, so the mask opening reads as a
        // window onto a bigger space rather than a div growing.
        gsap.utils.toArray<HTMLElement>('.work-card__frame', root.current).forEach((frame) => {
          const img = frame.querySelector('img')
          if (img) gsap.set(img, { scale: 1.12 })
          gsap.fromTo(
            frame,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: D.reveal * 3,
              ease: 'poster',
              scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
            },
          )
          gsap.to(img, {
            scale: 1,
            duration: 0.9,
            ease: 'poster',
            scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
          })
        })

      return () => offs.forEach((off) => off())
    },
    { scope: root },
  )

  return (
    <Section
      id="work"
      index="04"
      label="Selected work"
      variant="circ"
      title={<>Things I&rsquo;ve <em>built</em></>}
      lede="Seven pieces of shipped work — a self-hosted Linux PaaS, client real estate platform, air quality engine, AI grading, commerce, and security research."
    >
      <div ref={root} className="work-grid">
        {PROJECTS.map((p, i) => (
          <article
            key={p.number}
            className={i === 0 ? 'work-card work-card--featured' : 'work-card'}
            data-reveal
          >
            {/* At rest a desaturated plate; on hover full colour + crop marks */}
            {p.link ? (
              <a
                className="work-card__frame plate"
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                aria-label={`${p.title} — open in a new tab`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </a>
            ) : (
              <div className="work-card__frame plate">
                <img
                  src={p.image}
                  alt={p.title}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
            )}

            <div className="work-card__info">
              <div className="work-card__head">
                <span className="row__idx">{p.number}</span>
                <h3 className="work-card__title">{p.title}</h3>
              </div>

              <p className="work-card__kicker">{p.kicker}</p>
              <p className="work-card__desc">{p.description}</p>

              <ul className="tags">
                {p.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Work
