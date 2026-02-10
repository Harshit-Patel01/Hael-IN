import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Skills.css'

gsap.registerPlugin(ScrollTrigger)

interface SkillCategory {
  name: string
  skills: { name: string; level: number }[]
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'GSAP', level: 80 }
    ]
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 85 },
      { name: 'Redis', level: 75 }
    ]
  },
  {
    name: 'DevOps & Tools',
    skills: [
      { name: 'AWS', level: 85 },
      { name: 'Docker', level: 90 },
      { name: 'Kubernetes', level: 75 },
      { name: 'Git', level: 95 },
      { name: 'CI/CD', level: 85 }
    ]
  },
  {
    name: 'Other',
    skills: [
      { name: 'Reverse Engineering', level: 80 },
      { name: 'Security', level: 75 },
      { name: 'IoT', level: 70 },
      { name: 'System Design', level: 85 }
    ]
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
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: category,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          })

          // Animate skill bars
          const skillBars = category.querySelectorAll('.skill-bar-fill')
          skillBars.forEach((bar, j) => {
            const level = bar.getAttribute('data-level')
            gsap.from(bar, {
              width: 0,
              duration: 1.2,
              delay: i * 0.1 + j * 0.05 + 0.3,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: category,
                start: 'top 75%',
                toggleActions: 'play none none reverse'
              }
            })
          })
        }
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="skills-section">
      <div className="section-header">
        <div className="section-label">capabilities</div>
        <h2 className="section-title">Skills & <span>Technologies</span></h2>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            ref={el => { categoryRefs.current[index] = el }}
            className="skill-category"
          >
            <h3 className="category-title">{category.name}</h3>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-bar-fill"
                      data-level={skill.level}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
