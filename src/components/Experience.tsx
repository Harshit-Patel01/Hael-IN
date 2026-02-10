import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Experience.css'

gsap.registerPlugin(ScrollTrigger)

interface ExperienceItem {
  year: string
  title: string
  company: string
  location: string
  description: string
  technologies: string[]
  type: 'work' | 'project' | 'education'
}

const experiences: ExperienceItem[] = [
  {
    year: '2024 - 2028',
    title: 'B.Tech in CSE-AI',
    company: 'KIET Group of Institutions',
    location: 'Ghaziabad',
    description: 'Specializing in Artificial Intelligence & Computer Science. Architecting scalable intelligent systems, researching neural network optimizations, and mastering advanced algorithmic problem-solving paradigms.',
    technologies: ['Deep Learning', 'IoT', 'Algorithms'],
    type: 'education'
  },
  {
    year: '2022 - 2023',
    title: 'Intermediate (XII)',
    company: 'Sacred Hearts School',
    location: 'Bareilly',
    description: 'Cultivated a rigorous analytical foundation in core sciences and advanced mathematics. Developed disciplined methodologies for complex problem decomposition and abstract thinking.',
    technologies: ['Physics', 'Mathematics', 'Computer Science', 'Analytical Logic'],
    type: 'education'
  }
]

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const progressRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  // Handle resize for mobile check
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) return // Disable complex GSAP on mobile, rely on CSS

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean)
      const totalCards = cards.length

      // Initialize first card
      if (cards[0]) {
        gsap.set(cards[0], { opacity: 1, visibility: 'visible', transform: 'translateY(0) scale(1)' })
        cards[0].classList.add('active')
      }

      // Animate cards based on scroll - using CSS sticky, no GSAP pin
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom', // Animate over the full height of the sticky section
        scrub: 1,
        onUpdate: (self) => {
          // Update progress bar
          if (progressRef.current) {
            progressRef.current.style.height = `${self.progress * 100}%`
          }

          // Calculate current card index
          const progress = self.progress
          const index = Math.min(
            Math.floor(progress * totalCards),
            totalCards - 1
          )

          // Animate cards
          cards.forEach((card, i) => {
            if (!card) return

            if (i === index) {
              // Current Active Card
              card.classList.add('active')
              gsap.to(card, {
                opacity: 1,
                visibility: 'visible',
                y: 0,
                scale: 1,
                duration: 0.5,
                overwrite: true
              })
            } else if (i < index) {
              // Previous Card (Slide up and fade)
              card.classList.remove('active')
              gsap.to(card, {
                opacity: 0,
                y: -100,
                scale: 0.9,
                duration: 0.5,
                overwrite: true
              })
            } else {
              // Next Card (Wait below)
              card.classList.remove('active')
              gsap.to(card, {
                opacity: 0,
                y: 100,
                scale: 0.9,
                duration: 0.5,
                overwrite: true
              })
            }
          })
        }
      })
    })

    return () => ctx.revert()
  }, [isMobile])

  return (
    <section ref={sectionRef} id="experience" className="experience-section">
      <div ref={containerRef} className="experience-pinned-container">

        <div className="experience-header">
          <div className="section-label">journey</div>
          <h2 className="section-title">Timeline</h2>
        </div>

        {/* Visual Line Progress */}
        <div className="timeline-visual">
          <div ref={progressRef} className="timeline-progress" />
        </div>

        <div className="timeline-cards-container">
          {experiences.map((exp, index) => (
            <div
              key={index}
              ref={el => { cardsRef.current[index] = el }}
              className="timeline-card"
            >
              <div className="timeline-card-header">
                <div>
                  <h3 className="timeline-role">{exp.title}</h3>
                  <div className="timeline-org">
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="timeline-date">{exp.year}</div>
              </div>

              <p className="timeline-body">{exp.description}</p>

              <div className="timeline-tags">
                {exp.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
