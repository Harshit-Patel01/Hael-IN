import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ThemeToggle from './ThemeToggle'
import '../styles/Header.css'

gsap.registerPlugin(ScrollTrigger)

const Header = () => {
  const headerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<SVGSVGElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const themeToggleRef = useRef<HTMLDivElement>(null)
  const [activeSection, setActiveSection] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    document.body.style.overflow = !isMenuOpen ? 'hidden' : 'auto'
  }

  // Header Animation: Starts clustered, spreads on scroll
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Dynamic centering calculation
      const logo = logoRef.current
      const nav = navRef.current

      if (logo && nav) {
        // Get dimensions
        const logoRect = logo.getBoundingClientRect()
        const navRect = nav.getBoundingClientRect()
        const windowWidth = window.innerWidth

        // Calculate the total width of the content group (Logo + Gap + Nav)
        const gap = 40
        const totalContentWidth = logoRect.width + gap + navRect.width

        // Calculate the starting X position to center the entire group
        const startX = (windowWidth - totalContentWidth) / 2

        // Target positions (relative to viewport)
        const logoTargetX = startX
        const navTargetX = startX + logoRect.width + gap

        // Calculate the translation distance needed from their CSS-defined positions
        const logoTranslation = logoTargetX - logoRect.left
        const navTranslation = navTargetX - navRect.left

        // Set initial positions (clustered in center)
        gsap.set(logo, { x: logoTranslation })
        gsap.set(nav, { x: navTranslation })

        // Initial Fade In
        gsap.fromTo(headerRef.current,
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
        )

        // Scroll Animation: Spread back to natural positions (x: 0)
        gsap.to([logo, nav], {
          x: 0,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: '500px top',
            scrub: 1,
          }
        })
      }
    }, headerRef)

    return () => ctx.revert()
  }, [])

  // Track active section based on scroll position
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Home section (First 30% of Hero)
      ScrollTrigger.create({
        trigger: '#home',
        start: 'top 10px', // Adjusted to catch "top" better
        end: '30% top',
        onEnter: () => setActiveSection(0),
        onEnterBack: () => setActiveSection(0),
        onLeave: () => setActiveSection(1) // Ensure we switch when leaving
      })

      // About section (Remaining 70% of Hero)
      ScrollTrigger.create({
        trigger: '#home',
        start: '30% top',
        end: 'bottom top',
        onEnter: () => setActiveSection(1),
        onEnterBack: () => setActiveSection(1),
      })

      // Skills section
      ScrollTrigger.create({
        trigger: '#skills',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(2),
        onEnterBack: () => setActiveSection(2),
      })

      // Experience section
      ScrollTrigger.create({
        trigger: '#experience',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(3),
        onEnterBack: () => setActiveSection(3),
      })

      // Work section
      ScrollTrigger.create({
        trigger: '#work',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(4),
        onEnterBack: () => setActiveSection(4),
      })

      // Contact section
      ScrollTrigger.create({
        trigger: '#contact',
        start: 'top center',
        end: 'bottom bottom',
        onEnter: () => setActiveSection(5),
        onEnterBack: () => setActiveSection(5),
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      <header ref={headerRef} className={`header ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="header-inner">
          {/* Logo */}
          <div className="logo">
            <svg ref={logoRef} className="logo-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer hexagon */}
              <polygon
                points="20,3 35,11 35,29 20,37 5,29 5,11"
                stroke="var(--primary)"
                strokeWidth="1.5"
                fill="none"
                opacity="0.7"
              />
              {/* Inner triangle up */}
              <polygon
                points="20,8 30,25 10,25"
                stroke="var(--cream)"
                strokeWidth="1"
                fill="none"
                opacity="0.6"
              />
              {/* Inner triangle down */}
              <polygon
                points="20,30 27,15 13,15"
                fill="var(--brown-dark)"
                opacity="0.5"
              />
              {/* Center core */}
              <circle cx="20" cy="20" r="4" fill="var(--primary)" opacity="0.8"/>
              <circle cx="20" cy="20" r="2" fill="var(--cream)"/>
              {/* Node points */}
              <circle cx="20" cy="8" r="2.5" fill="var(--primary)"/>
              <circle cx="30" cy="25" r="2.5" stroke="var(--cream)" strokeWidth="1" fill="none"/>
              <circle cx="10" cy="25" r="2.5" fill="var(--brown-dark)"/>
              {/* Connection lines */}
              <line x1="20" y1="8" x2="20" y2="16" stroke="var(--primary)" strokeWidth="0.75" opacity="0.4"/>
              <line x1="30" y1="25" x2="24" y2="20" stroke="var(--cream)" strokeWidth="0.75" opacity="0.4"/>
              <line x1="10" y1="25" x2="16" y2="20" stroke="var(--brown-dark)" strokeWidth="0.75" opacity="0.4"/>
            </svg>
          </div>

          {/* Navigation */}
          <nav ref={navRef} className="nav">
            <ul className="nav-links">
              <li><a href="#home" className={`nav-link ${activeSection === 0 ? 'active' : ''}`}>Home</a></li>
              <li><a href="#about" className={`nav-link ${activeSection === 1 ? 'active' : ''}`}>About</a></li>
              <li><a href="#skills" className={`nav-link ${activeSection === 2 ? 'active' : ''}`}>Skills</a></li>
              <li><a href="#experience" className={`nav-link ${activeSection === 3 ? 'active' : ''}`}>Experience</a></li>
              <li><a href="#work" className={`nav-link ${activeSection === 4 ? 'active' : ''}`}>Work</a></li>
              <li><a href="#contact" className={`nav-link ${activeSection === 5 ? 'active' : ''}`}>Contact</a></li>
            </ul>

            {/* Theme Toggle in Header */}
            <div ref={themeToggleRef} className="header-theme-toggle">
                <ThemeToggle />
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`mobile-menu-btn ${isMenuOpen ? 'open' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li>
            <a href="#home" className={`mobile-nav-link ${activeSection === 0 ? 'active' : ''}`} onClick={toggleMenu}>Home</a>
          </li>
          <li>
            <a href="#about" className={`mobile-nav-link ${activeSection === 1 ? 'active' : ''}`} onClick={toggleMenu}>About</a>
          </li>
          <li>
            <a href="#skills" className={`mobile-nav-link ${activeSection === 2 ? 'active' : ''}`} onClick={toggleMenu}>Skills</a>
          </li>
          <li>
            <a href="#experience" className={`mobile-nav-link ${activeSection === 3 ? 'active' : ''}`} onClick={toggleMenu}>Experience</a>
          </li>
          <li>
            <a href="#work" className={`mobile-nav-link ${activeSection === 4 ? 'active' : ''}`} onClick={toggleMenu}>Work</a>
          </li>
          <li>
            <a href="#contact" className={`mobile-nav-link ${activeSection === 5 ? 'active' : ''}`} onClick={toggleMenu}>Contact</a>
          </li>
        </ul>
      </div>

      {/* Header Blur Gradient */}
      <div className="header-blur" />
    </>
  )
}

export default Header
