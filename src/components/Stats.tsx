import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Stats.css'

gsap.registerPlugin(ScrollTrigger)

interface GitHubData {
  public_repos: number
  followers: number
  following: number
  public_gists: number
}

const Stats = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [githubData, setGithubData] = useState<GitHubData | null>(null)
  const statsContentRef = useRef<HTMLDivElement>(null)
  const profileCardsRef = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    // Fetch GitHub data
    fetch('https://api.github.com/users/Harshit-Patel01')
      .then(res => res.json())
      .then(data => setGithubData(data))
      .catch(err => console.log('GitHub API error:', err))
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stats content parallax
      if (statsContentRef.current) {
        gsap.from(statsContentRef.current, {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        })
      }

      // Profile cards stagger animation
      profileCardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.from(card, {
            y: 50,
            opacity: 0,
            scale: 0.9,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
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
      const nextSection = document.getElementById('contact')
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

  const profiles = [
    { name: 'GitHub', url: 'https://github.com/Harshit-Patel01', icon: 'github' },
    { name: 'LeetCode', url: 'https://leetcode.com/Harshit_Patel01', icon: 'leetcode' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/Harshit-Patel01', icon: 'linkedin' },
    { name: 'X', url: 'https://twitter.com/hxrshit_s', icon: 'twitter' }
  ]

  const renderIcon = (icon: string) => {
    switch (icon) {
      case 'github':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 1C19.91 1 18.73 0.650001 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.650001 5.09 1 5.09 1C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55" />
          </svg>
        )
      case 'leetcode':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" />
            <path d="M2 17L12 22L22 17" />
            <path d="M2 12L12 17L22 12" />
          </svg>
        )
      case 'linkedin':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" />
            <path d="M6 9H2V21H6V9Z" />
            <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" />
          </svg>
        )
      case 'twitter':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 4L20 20M20 4L4 20" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section ref={sectionRef} id="stats" className="stats-section">
      <div className="section-header">
        <div className="section-label">presence</div>
        <h2 className="section-title">Where I <span>exist</span></h2>
      </div>

      <div ref={statsContentRef} className="stats-content">
        {/* GitHub Card - Full Width */}
        <div className="github-card-large lens-reveal">
          <div className="github-header-large">
            <div className="github-identity">
              <svg className="github-icon-large" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 1C19.91 1 18.73 0.650001 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.650001 5.09 1 5.09 1C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55C9.611 15.89 9.35726 16.2954 9.19531 16.7399C9.03335 17.1844 8.96681 17.658 9 18.13V22" />
              </svg>
              <div className="github-info">
                <span className="github-username-large">Harshit-Patel01</span>
                <span className="github-subtitle">GitHub Activity</span>
              </div>
            </div>
            <a href="https://github.com/Harshit-Patel01" target="_blank" rel="noopener noreferrer" className="github-visit">
              View Profile
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>

          {/* Real GitHub Contribution Chart */}
          <div className="github-contributions">
            <div className="contributions-label">contribution activity</div>
            <img
              src="https://ghchart.rshah.org/a67c52/Harshit-Patel01"
              alt="GitHub Contribution Graph"
              className="github-chart"
            />
          </div>

          {/* Stats Row */}
          <div className="github-stats-row">
            <div className="github-stat">
              <span className="github-stat-number">{githubData?.public_repos || '—'}</span>
              <span className="github-stat-label">Repositories</span>
            </div>
            <div className="github-stat">
              <span className="github-stat-number">{githubData?.followers || '—'}</span>
              <span className="github-stat-label">Followers</span>
            </div>
            <div className="github-stat">
              <span className="github-stat-number">{githubData?.following || '—'}</span>
              <span className="github-stat-label">Following</span>
            </div>
            <div className="github-stat">
              <span className="github-stat-number">{githubData?.public_gists || '—'}</span>
              <span className="github-stat-label">Gists</span>
            </div>
          </div>
        </div>

        {/* Profile Links */}
        <div className="profiles-row">
          {profiles.map((profile, index) => (
            <a
              key={profile.name}
              ref={el => { profileCardsRef.current[index] = el }}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-card"
            >
              {renderIcon(profile.icon)}
              <span className="profile-card-name">{profile.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
