import { useEffect, useRef } from 'react'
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
    year: '2024 - Present',
    title: 'Full Stack Developer',
    company: 'Tech Company',
    location: 'Remote',
    description: 'Building scalable web applications with modern frameworks and cloud infrastructure.',
    technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
    type: 'work'
  },
  {
    year: '2023 - 2024',
    title: 'Software Engineer',
    company: 'Startup Inc.',
    location: 'San Francisco, CA',
    description: 'Developed microservices architecture and implemented CI/CD pipelines.',
    technologies: ['TypeScript', 'Docker', 'Kubernetes', 'MongoDB'],
    type: 'work'
  },
  {
    year: '2022 - 2023',
    title: 'Cloud Infrastructure Platform',
    company: 'Personal Project',
    location: 'Open Source',
    description: 'Created automated deployment system for multi-region cloud architecture.',
    technologies: ['Terraform', 'AWS', 'Python'],
    type: 'project'
  },
  {
    year: '2020 - 2024',
    title: 'Bachelor of Science in Computer Science',
    company: 'University Name',
    location: 'City, State',
    description: 'Focused on software engineering, algorithms, and distributed systems.',
    technologies: ['Data Structures', 'Algorithms', 'System Design'],
    type: 'education'
  }
]

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate timeline line
      if (timelineRef.current) {
        gsap.from(timelineRef.current, {
          scaleY: 0,
          transformOrigin: 'top',
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        })
      }

      // Animate timeline items
      itemRefs.current.forEach((item, i) => {
        if (item) {
          gsap.from(item, {
            x: i % 2 === 0 ? -100 : 100,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          })
        }
      })
    })

    return () => ctx.revert()
  }, [])

  // Stacking effect
  useEffect(() => {
    const ctx = gsap.context(() => {
      const nextSection = document.getElementById('work')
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

  const getTypeIcon = (type: 'work' | 'project' | 'education') => {
    switch (type) {
      case 'work':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
        )
      case 'project':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
        )
      case 'education':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        )
    }
  }

  return (
    <section ref={sectionRef} id="experience" className="experience-section">
      <div className="section-header">
        <div className="section-label">journey</div>
        <h2 className="section-title">Experience & <span>Timeline</span></h2>
      </div>

      <div className="timeline-container">
        <div ref={timelineRef} className="timeline-line" />

        {experiences.map((exp, index) => (
          <div
            key={index}
            ref={el => { itemRefs.current[index] = el }}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} ${exp.type}`}
          >
            <div className="timeline-dot">
              <div className="timeline-icon">
                {getTypeIcon(exp.type)}
              </div>
            </div>

            <div className="timeline-content">
              <div className="timeline-year">{exp.year}</div>
              <h3 className="timeline-title">{exp.title}</h3>
              <div className="timeline-company">
                <span>{exp.company}</span>
                <span className="timeline-location">{exp.location}</span>
              </div>
              <p className="timeline-description">{exp.description}</p>
              <div className="timeline-tech">
                {exp.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
