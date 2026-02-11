import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Work.css'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  number: string
  title: string
  description: string
  tags: string[]
  link: string
  image?: string
  hiddenText?: string
}

const projects: Project[] = [
  {
    number: '01',
    title: 'Cloud Infrastructure Platform',
    description: 'Automated deployment system for multi-region cloud architecture with real-time monitoring and scaling.',
    tags: ['AWS', 'Terraform', 'K8s'],
    link: '#',
    hiddenText: 'Built for scale'
  },
  {
    number: '02',
    title: 'IoT Mesh Network',
    description: 'Connected sensor network with edge computing capabilities and web-based control interface.',
    tags: ['React', 'MQTT', 'Node'],
    link: '#',
    hiddenText: 'Always connected'
  },
  {
    number: '03',
    title: 'Binary Analysis Tool',
    description: 'Automated vulnerability scanner for desktop applications using static and dynamic analysis.',
    tags: ['Python', 'RE', 'Security'],
    image: 'assets/binary.png',
    link: '#',
    hiddenText: 'Find the flaws'
  },
  {
    number: '04',
    title: 'AI Evaluator - Answer Sheet Evaluation',
    description: 'Intelligent answer sheet evaluation platform that leverages AI/ML to automatically grade student exam papers.',
    tags: ['TypeScript', 'NodeJS', 'React','Docker','PostgreSQL','AI API'],
    image: 'src/assets/evaluator.png',
    link: 'https://evaluator.hael.in',
    hiddenText: 'Work together'
  }
]

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null)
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
    if (isMobile) return

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean)
      const totalCards = cards.length

      // Initialize first card
      if (cards[0]) {
        gsap.set(cards[0], { opacity: 1, visibility: 'visible', transform: 'translateZ(0) scale(1) translateY(0)' })
        cards[0].classList.add('active')
      }

      // Animate cards based on scroll - using CSS sticky
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom', // Animate over the full height of the sticky section
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress
          const index = Math.min(
            Math.floor(progress * totalCards),
            totalCards - 1
          )

          cards.forEach((card, i) => {
            if (!card) return

            if (i === index) {
              // Active Card - Front and center
              card.classList.add('active')
              gsap.to(card, {
                opacity: 1,
                visibility: 'visible',
                y: 0,
                z: 0,
                rotateX: 0,
                scale: 1,
                duration: 0.8,
                ease: 'power2.out',
                overwrite: true
              })
            } else if (i < index) {
              // Previous Card - Moves up and pushes back into 3D space (Stacking top)
              card.classList.remove('active')
              gsap.to(card, {
                opacity: 0, // Fade out to avoid clutter
                y: -150,
                z: -200, // Push deeper
                rotateX: 15, // Tilt slightly
                scale: 0.85,
                duration: 0.8,
                ease: 'power2.out',
                overwrite: true
              })
            } else {
              // Next Card - Waits below, tilted forward
              card.classList.remove('active')
              gsap.to(card, {
                opacity: 0,
                y: 150,
                z: 0,
                rotateX: -15, // Tilt forward
                scale: 0.9,
                duration: 0.8,
                ease: 'power2.out',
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
    <section ref={sectionRef} id="work" className="work-section">
      <div className="work-parallax-bg">
        <div className="work-bg-shape work-bg-shape-1" />
        <div className="work-bg-shape work-bg-shape-2" />
      </div>

      <div className="work-pinned-container">
        <div className="section-header-work">
          <div className="section-label">selected work</div>
          <h2 className="section-title">Things I've <span>built</span></h2>
        </div>

        <div className="work-grid-container">
          {projects.map((project, index) => (
            <div
              key={project.number}
              ref={el => { cardsRef.current[index] = el }}
              className="project-card-3d"
            >
              <div className="project-image-container">
                <div className="project-image-placeholder">
                  {project.image && <img src={project.image} alt={project.title} className="project-image" />}
                </div>
              </div>

              <div className="project-content">
                <span className="project-number-large">{project.number}</span>

                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map(tag => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>

                  <a href={project.link} className="project-link-btn">
                    View Project
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
