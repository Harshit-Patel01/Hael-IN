import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Header.css'

gsap.registerPlugin(ScrollTrigger)

const Header = () => {
  const headerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<SVGSVGElement>(null)
  const gridIconRef = useRef<HTMLDivElement>(null)
  const [activeSection, setActiveSection] = useState(0)

  // Initial animation
  useEffect(() => {
    if (!headerRef.current || !logoRef.current || !gridIconRef.current) return

    const navLinks = headerRef.current.querySelectorAll('.nav-link')

    const tl = gsap.timeline()

    // Header slides down
    tl.fromTo(headerRef.current,
      { y: -100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
      }
    )

    // Logo spins in
    tl.fromTo(logoRef.current,
      { scale: 0, rotation: -180 },
      {
        scale: 1,
        rotation: 0,
        duration: 0.6,
        ease: 'back.out(1.7)'
      }, '-=0.4')

    // Nav links stagger in
    if (navLinks.length) {
      tl.fromTo(navLinks,
        { y: -20, opacity: 0 },
        {
          y: 0,
          opacity: 0.6,
          stagger: 0.08,
          duration: 0.4,
          ease: 'power2.out'
        }, '-=0.3')
    }

    // Grid icon pops in
    tl.fromTo(gridIconRef.current,
      { scale: 0 },
      {
        scale: 1,
        duration: 0.4,
        ease: 'back.out(1.7)'
      }, '-=0.2')

    return () => tl.kill()
  }, [])

  // Track active section based on scroll position
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Home/Hero section (default)
      ScrollTrigger.create({
        trigger: '#home',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(0),
        onEnterBack: () => setActiveSection(0),
      })

      // About section
      ScrollTrigger.create({
        trigger: '#about',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(1),
        onEnterBack: () => setActiveSection(1),
      })

      // Work section
      ScrollTrigger.create({
        trigger: '#work',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(2),
        onEnterBack: () => setActiveSection(2),
      })

      // Contact section
      ScrollTrigger.create({
        trigger: '#contact',
        start: 'top center',
        onEnter: () => setActiveSection(3),
        onEnterBack: () => setActiveSection(3),
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      <header ref={headerRef} className="header">
        <div className="header-inner">
          {/* Logo */}
          <div className="logo">
            <svg ref={logoRef} className="logo-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer hexagon */}
              <polygon
                points="20,3 35,11 35,29 20,37 5,29 5,11"
                stroke="#afc0ef"
                strokeWidth="1.5"
                fill="none"
                opacity="0.7"
              />
              {/* Inner triangle up */}
              <polygon
                points="20,8 30,25 10,25"
                stroke="#eaeced"
                strokeWidth="1"
                fill="none"
                opacity="0.6"
              />
              {/* Inner triangle down */}
              <polygon
                points="20,30 27,15 13,15"
                fill="#3f3b39"
                opacity="0.5"
              />
              {/* Center core */}
              <circle cx="20" cy="20" r="4" fill="#afc0ef" opacity="0.8"/>
              <circle cx="20" cy="20" r="2" fill="#eaeced"/>
              {/* Node points */}
              <circle cx="20" cy="8" r="2.5" fill="#afc0ef"/>
              <circle cx="30" cy="25" r="2.5" stroke="#eaeced" strokeWidth="1" fill="none"/>
              <circle cx="10" cy="25" r="2.5" fill="#3f3b39"/>
              {/* Connection lines */}
              <line x1="20" y1="8" x2="20" y2="16" stroke="#afc0ef" strokeWidth="0.75" opacity="0.4"/>
              <line x1="30" y1="25" x2="24" y2="20" stroke="#eaeced" strokeWidth="0.75" opacity="0.4"/>
              <line x1="10" y1="25" x2="16" y2="20" stroke="#3f3b39" strokeWidth="0.75" opacity="0.4"/>
            </svg>
          </div>

          {/* Navigation */}
          <nav className="nav">
            <ul className="nav-links">
              <li><a href="#home" className={`nav-link ${activeSection === 0 ? 'active' : ''}`}>Home</a></li>
              <li><a href="#about" className={`nav-link ${activeSection === 1 ? 'active' : ''}`}>About</a></li>
              <li><a href="#skills" className={`nav-link ${activeSection === 2 ? 'active' : ''}`}>Skills</a></li>
              <li><a href="#experience" className={`nav-link ${activeSection === 3 ? 'active' : ''}`}>Experience</a></li>
              <li><a href="#work" className={`nav-link ${activeSection === 4 ? 'active' : ''}`}>Work</a></li>
              <li><a href="#contact" className={`nav-link ${activeSection === 5 ? 'active' : ''}`}>Contact</a></li>
            </ul>

            {/* Grid Icon */}
            <div ref={gridIconRef} className="grid-icon">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </nav>
        </div>
      </header>

      {/* Header Blur Gradient */}
      <div className="header-blur" />
    </>
  )
}

export default Header
