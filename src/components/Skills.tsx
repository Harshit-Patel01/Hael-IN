import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Skills.css'

gsap.registerPlugin(ScrollTrigger)

interface SkillCategory {
  name: string
  skills: string[]
  description: string
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    description: 'Crafting responsive, performant, and accessible user interfaces.',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GSAP']
  },
  {
    name: 'Backend',
    description: 'Building robust, scalable server-side logic and databases.',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Supabase', 'Express', 'Firebase']
  },
  {
    name: 'DevOps & Tools',
    description: 'Streamlining deployment pipelines and infrastructure management.',
    skills: ['Docker', 'Git', 'CI/CD', 'Linux','Azure','AWS Cloud Practitioner']
  },
  {
    name: 'Architecture',
    description: 'Designing resilient systems and secure application patterns.',
    skills: ['System Design', 'Microservices', 'Event-Driven', 'Security', 'IoT', 'REST']
  }
]

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const [isMobile, setIsMobile] = useState(false)

  // Handle resize for mobile check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) return // Disable GSAP horizontal scroll on mobile

    const ctx = gsap.context(() => {
      if (trackRef.current && sectionRef.current) {
        // Horizontal Scroll Animation
        // The section is sticky at top:0 (via CSS).
        // We animate the track to the left based on the scroll of the section's height.

        // Calculate total width to scroll: Track width - Viewport width
        // We add some padding/margin logic if needed
        const getScrollAmount = () => {
          if (!trackRef.current) return 0
          const trackWidth = trackRef.current.scrollWidth
          const viewportWidth = window.innerWidth
          return -(trackWidth - viewportWidth) // +100 for some padding
        }

        const tween = gsap.to(trackRef.current, {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=100vh', // Reduced from 150vh to match CSS height (200vh total - 100vh viewport)
            scrub: 1,
            invalidateOnRefresh: true
          }
        })

        // Animate cards as they enter viewport horizontally
        cardsRef.current.forEach((card, i) => {
          if (card) {
            // Parallax or scale effect for cards
            gsap.fromTo(card.querySelector('.skill-card-inner'),
              { scale: 0.9, opacity: 0.8 },
              {
                scale: 1,
                opacity: 1,
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: () => `top+=${i * 120} top`, // Adjusted stagger for tighter scroll
                  end: () => `top+=${(i + 1) * 120} top`,
                  scrub: true,
                  containerAnimation: tween
                }
              }
            )
          }
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="skills-section">
      <div className="skills-sticky-container">

        <div className="skills-intro">
          <div className="section-label">capabilities</div>
          <h2 className="section-title">Skills & <span>Tech</span></h2>
          <p className="skills-desc">
            A curated stack of technologies I use to build digital products.
          </p>
        </div>

        <div ref={trackRef} className="skills-horizontal-track">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              ref={el => { cardsRef.current[index] = el }}
              className="skill-card-wrapper"
            >
              <div className="skill-card-inner">
                <div className="skill-card-header">
                  <span className="skill-card-number">0{index + 1}</span>
                  <h3 className="skill-card-title">{category.name}</h3>
                </div>
                <p className="skill-card-desc">{category.description}</p>
                <div className="skill-tags-list">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Filler to ensure enough scroll space at the end */}
          <div className="skill-card-spacer" />
        </div>
      </div>
    </section>
  )
}

export default Skills
