import { useEffect, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Components
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Work from './components/Work'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'

// Styles
import './styles/global.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isLoading, setIsLoading] = useState(true)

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

  // Scroll progress bar and back to top button
  useEffect(() => {
    if (isLoading) return

    const updateScrollProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100
      const progressBar = document.getElementById('scroll-progress')
      if (progressBar) {
        progressBar.style.width = `${scrollPercent}%`
      }

      const backToTop = document.getElementById('back-to-top')
      if (backToTop) {
        if (scrollTop > 500) {
          backToTop.classList.add('visible')
        } else {
          backToTop.classList.remove('visible')
        }
      }
    }

    window.addEventListener('scroll', updateScrollProgress)
    return () => window.removeEventListener('scroll', updateScrollProgress)
  }, [isLoading])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="scroll-progress-bar" id="scroll-progress" />

      {/* Custom Cursor - Always rendered to ensure visibility */}
      <Cursor />

      {/* Loader - dark background overlay that fades out */}
      {isLoading && <Loader onComplete={handleLoaderComplete} />}

      {/* Header */}
      {!isLoading && <Header />}

      {/* Theme Toggle */}
      {!isLoading && <ThemeToggle />}

      {/* Grid Background */}
      <div className="grid-bg" />

      {/* Hero - ALWAYS rendered, block reveals controlled by loader event */}
      <Hero />

      {/* Content that mounts after loading */}
      {!isLoading && (
        <>
          {/* Scroll Hint */}
          <div className="scroll-hint" id="scroll-hint">
            scroll
          </div>

          {/* Skills Section */}
          <Skills />

          {/* Experience Section */}
          <Experience />

          {/* Work Section */}
          <Work />

          {/* Stats Section */}
          <Stats />

          {/* Contact Section */}
          <Contact />

          {/* Footer */}
          <Footer />

          {/* Back to Top Button */}
          <button className="back-to-top" id="back-to-top" aria-label="Back to top" onClick={scrollToTop}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 19V5M5 12L12 5L19 12" />
            </svg>
          </button>
        </>
      )}
    </>
  )
}

export default App
