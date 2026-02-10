import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Skills.css'

gsap.registerPlugin(ScrollTrigger)

interface SkillCategory {
  name: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GSAP', 'Three.js']
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL']
  },
  {
    name: 'DevOps & Tools',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Git', 'CI/CD', 'Linux']
  },
  {
    name: 'Architecture',
    skills: ['System Design', 'Microservices', 'Event-Driven', 'Security', 'IoT', 'REST']
  }
]

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate skill categories
      categoryRefs.current.forEach((category, i) => {
        if (category) {
          gsap.from(category, {
            y: 100,
            opacity: 0,
            duration: 1,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: category,
              start: 'top 90%',
              toggleActions: 'play none none reverse'
            }
          })

          // Stagger animate skills within category
          const skills = category.querySelectorAll('.skill-tag')
          gsap.from(skills, {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.05,
            delay: i * 0.1 + 0.3,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: category,
              start: 'top 90%',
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
      const nextSection = document.getElementById('experience')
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
    <section ref={sectionRef} id="skills" className="skills-section">
      <div className="section-header">
        <div className="section-label">capabilities</div>
        <h2 className="section-title">Skills & <span>Technologies</span></h2>
      </div>

      <div className="skills-grid-new">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            ref={el => { categoryRefs.current[index] = el }}
            className="skill-category-card"
          >
            <div className="category-header">
              <span className="category-number">0{index + 1}</span>
              <h3 className="category-title-new">{category.name}</h3>
            </div>
            <div className="skills-tags-container">
              {category.skills.map((skill, skillIndex) => (
                <span key={skillIndex} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
            <div className="card-decoration"></div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
