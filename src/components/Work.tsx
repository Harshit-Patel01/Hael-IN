import { useEffect, useRef } from 'react'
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
    link: '#',
    hiddenText: 'Find the flaws'
  },
  {
    number: '04',
    title: 'Real-time Collaboration App',
    description: 'Full-stack web application with live document editing, presence indicators, and version control.',
    tags: ['TypeScript', 'WebSocket', 'Redis'],
    link: '#',
    hiddenText: 'Work together'
  }
]

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const projectCardsRef = useRef<(HTMLDivElement | null)[]>([])
  const parallaxBgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background effect
      if (parallaxBgRef.current) {
        gsap.to(parallaxBgRef.current, {
          y: -100,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        })
      }

      // Project cards stagger animation with parallax
      projectCardsRef.current.forEach((card, i) => {
        if (card) {
          // Entrance animation
          gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          })

          // Parallax effect on scroll
          gsap.to(card, {
            y: -30 * (i % 2 === 0 ? 1 : -1),
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5
            }
          })

          // Mouse parallax effect
          const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2
            const deltaX = (e.clientX - centerX) / rect.width
            const deltaY = (e.clientY - centerY) / rect.height

            gsap.to(card, {
              rotateX: deltaY * -5,
              rotateY: deltaX * 5,
              transformPerspective: 1000,
              duration: 0.5,
              ease: 'power2.out'
            })
          }

          const handleMouseLeave = () => {
            gsap.to(card, {
              rotateX: 0,
              rotateY: 0,
              duration: 0.5,
              ease: 'power2.out'
            })
          }

          card.addEventListener('mousemove', handleMouseMove)
          card.addEventListener('mouseleave', handleMouseLeave)
        }
      })
    })

    return () => ctx.revert()
  }, [])

  // Stacking effect
  useEffect(() => {
    const ctx = gsap.context(() => {
      const nextSection = document.getElementById('stats')
      if (nextSection && sectionRef.current) {
        gsap.to(sectionRef.current, {
          scale: 0.9,
          // opacity: 0, // Ensure opacity is not reduced
          // filter: 'brightness(0.5)', // Removed per user request
          ease: 'none',
          scrollTrigger: {
            trigger: nextSection,
            start: 'top bottom',
            end: 'top top',
            scrub: true
          }
        })
      }
    })
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="work-section">
      {/* Parallax Background Elements */}
      <div ref={parallaxBgRef} className="work-parallax-bg">
        <div className="work-bg-shape work-bg-shape-1" />
        <div className="work-bg-shape work-bg-shape-2" />
        <div className="work-bg-shape work-bg-shape-3" />
      </div>

      <div className="section-header">
        <div className="section-label">selected work</div>
        <h2 className="section-title">Things I've <span>built</span></h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={project.number}
            ref={el => { projectCardsRef.current[index] = el }}
            className="project-card lens-reveal"
          >
            <span className="project-number">{project.number}</span>
            <a href={project.link} className="project-link" aria-label="View project">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="project-tags">
              {project.tags.map(tag => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
            {/* Hidden text revealed on lens hover */}
            <div className="project-hidden">
              <span>{project.hiddenText}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Work
