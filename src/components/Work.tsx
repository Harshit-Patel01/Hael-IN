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
    title: 'AI Evaluator - Answer Sheet Evaluation',
    description: 'Intelligent answer sheet evaluation platform that leverages AI/ML to automatically grade student exam papers.',
    tags: ['TypeScript', 'NodeJS', 'React','Docker','PostgreSQL','AI API'],
    image: '/evaluator.png',
    link: 'https://evaluator.hael.in',
    hiddenText: 'AI Grading, Real Results'
  },
  {
    number: '02',
    title: 'Skepped - Premium Sneaker Store',
    description: 'Skepped, your one-stop destination for premium sneakers from the worlds most popular brands.',
    tags: ['TypeScript', 'React', 'NodeJS', 'Supabase'],
    image: '/skepped.png',
    link: 'https://skepped.hael.in',
    hiddenText: 'Buy Sneakers, Not Hassles'
  },
  {
    number: '03',
    title: 'Room Finder',
    description: 'Roommate Finder, your one-stop destination for finding compatible roommates in your area.',
    tags: ['TypeScript', 'React', 'NodeJS', 'Supabase'],
    image: '/roommate.png',
    link: 'https://roommate.hael.in',
    hiddenText: 'Find Compatible Roommates, Simplify Your Search'
  },
  {
    number: '04',
    title: 'Secure Exam App Exploit',
    description: 'The security weakness exploited by the tools allows escaping the secure exam environment, enabling students to view and share answers in real-time.',
    tags: ['C++', 'Python', 'Electron','Windows DLL Injection'],
    image: '/exploit.png',
    link: 'https://github.com/Harshit-Patel01/CodeTantra-Vulnerability',
    hiddenText: 'Finding Flaws, Building Strength'
  }
]

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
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
      const track = trackRef.current
      if (!track) return

      const getScrollAmount = () => {
        let trackWidth = track.scrollWidth
        return -(trackWidth - window.innerWidth)
      }

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          start: 'top top',
          end: () => `+=${getScrollAmount() * -1}`, // Scroll amount defines the duration
          scrub: 1,
          invalidateOnRefresh: true,
        }
      })
    })

    return () => ctx.revert()
  }, [isMobile])

  return (
    <section ref={sectionRef} id="work" className="work-section-horizontal">
      <div className="work-container-wrapper">
        <div className="section-header-work-horizontal">
          <div className="section-label">selected work</div>
          <h2 className="section-title">Things I've <span>built</span></h2>
        </div>

        <div ref={trackRef} className="work-horizontal-track">
          {projects.map((project) => (
            <div key={project.number} className="project-card-horizontal">
              <div className="project-image-box">
                 <div className="project-image-wrapper">
                  {project.image && <img src={project.image} alt={project.title} className="project-img" />}
                 </div>
              </div>

              <div className="project-info-box">
                <span className="project-number-display">{project.number}</span>
                <h3 className="project-title-display">{project.title}</h3>
                <p className="project-desc-display">{project.description}</p>
                <div className="project-tags-display">
                    {project.tags.map(tag => (
                      <span key={tag} className="tag-pill">{tag}</span>
                    ))}
                </div>
                <a href={project.link} className="project-view-link">
                    View Project
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
