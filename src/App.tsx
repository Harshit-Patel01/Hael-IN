import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Components
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Styles
import './styles/global.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [scrollHintVisible, setScrollHintVisible] = useState(true)
  const [activeSection, setActiveSection] = useState(0)
  const [aboutVisualVisible, setAboutVisualVisible] = useState(false)

  // Refs for section tracking
  const workSectionRef = useRef<HTMLElement>(null)
  const statsSectionRef = useRef<HTMLElement>(null)
  const contactSectionRef = useRef<HTMLElement>(null)

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false)
  }, [])

  // Lock scroll during loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isLoading])

  // Update about visual visibility
  useEffect(() => {
    const aboutVisual = document.querySelector('.about-visual')
    if (aboutVisual) {
      if (aboutVisualVisible) {
        aboutVisual.classList.add('visible')
      } else {
        aboutVisual.classList.remove('visible')
      }
    }
  }, [aboutVisualVisible])

  // Section scroll detection
  useEffect(() => {
    if (isLoading) return

    const ctx = gsap.context(() => {
      // Work section scroll detection
      ScrollTrigger.create({
        trigger: workSectionRef.current,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(2),
        onEnterBack: () => setActiveSection(2),
      })

      // Stats section scroll detection
      ScrollTrigger.create({
        trigger: statsSectionRef.current,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(3),
        onEnterBack: () => setActiveSection(3),
      })

      // Contact section scroll detection
      ScrollTrigger.create({
        trigger: contactSectionRef.current,
        start: 'top center',
        onEnter: () => setActiveSection(4),
        onEnterBack: () => setActiveSection(4),
      })
    })

    return () => ctx.revert()
  }, [isLoading])

  return (
    <>
      {/* Loader - dark background overlay that fades out */}
      {isLoading && <Loader onComplete={handleLoaderComplete} />}

      {/* Custom Cursor */}
      {!isLoading && <Cursor />}

      {/* Header */}
      {!isLoading && <Header activeSection={activeSection} />}

      {/* Section Indicator */}
      {!isLoading && (
        <div className="section-indicator">
          <div className={`indicator-dot ${activeSection === 0 ? 'active' : ''}`}></div>
          <div className={`indicator-dot ${activeSection === 1 ? 'active' : ''}`}></div>
          <div className={`indicator-dot ${activeSection === 2 ? 'active' : ''}`}></div>
          <div className={`indicator-dot ${activeSection === 3 ? 'active' : ''}`}></div>
          <div className={`indicator-dot ${activeSection === 4 ? 'active' : ''}`}></div>
        </div>
      )}

      {/* Grid Background */}
      <div className="grid-bg" />

      {/* Hero - ALWAYS rendered, block reveals controlled by isLoading */}
      <Hero
        workSectionRef={workSectionRef}
        setScrollHintVisible={setScrollHintVisible}
        setActiveSection={setActiveSection}
        setAboutVisualVisible={setAboutVisualVisible}
        isLoading={isLoading}
      />

      {/* Content that mounts after loading */}
      {!isLoading && (
        <>
          {/* Scroll Hint */}
          <div className={`scroll-hint ${!scrollHintVisible ? 'hidden' : ''}`}>
            scroll
          </div>

          {/* Work Section */}
          <Work sectionRef={workSectionRef} />

          {/* Stats Section */}
          <Stats sectionRef={statsSectionRef} />

          {/* Contact Section */}
          <Contact sectionRef={contactSectionRef} />

          {/* Footer */}
          <Footer />
        </>
      )}
    </>
  )
}

export default App
