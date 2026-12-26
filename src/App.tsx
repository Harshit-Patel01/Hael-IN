import { useEffect, useState } from 'react'
import { ScrollTrigger } from './gsap/motion'
import { useSectionSnap } from './hooks/useSectionSnap'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Artifacts from './components/Artifacts'
import Header from './components/Header'
import Masthead from './components/Masthead'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Work from './components/Work'
import Contact from './components/Contact'
import './styles/global.css'

const SECTIONS = ['home', 'skills', 'experience', 'work', 'contact']

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function App() {
  const [isLoading, setIsLoading] = useState(() => !prefersReducedMotion())

  // Sections settle onto their boundaries with an eased scroll, rather
  // than the instant teleport CSS scroll-snap performs.
  useSectionSnap(SECTIONS, !isLoading)

  // Failsafe. The intro is a performance flourish and must never be able to
  // hold the page hostage — if the preloader's timeline fails to build for
  // any reason, scroll lock has to be released anyway. This is the single
  // guard against a permanently unscrollable, empty page.
  useEffect(() => {
    if (!isLoading) return
    const failsafe = window.setTimeout(() => setIsLoading(false), 4000)
    return () => window.clearTimeout(failsafe)
  }, [isLoading])

  // Lock scroll during the intro only
  useEffect(() => {
    document.documentElement.style.overflow = isLoading ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [isLoading])

  // Reduced motion: skip the intro entirely, kill every ScrollTrigger,
  // and clear any inline transform a cancelled animation left behind.
  useEffect(() => {
    if (!prefersReducedMotion()) return
    ScrollTrigger.getAll().forEach((st) => st.kill())
    document.documentElement.classList.add('fonts-ready', 'reduced-motion')
  }, [])

  return (
    <>
      <Cursor />
      <Artifacts />

      {isLoading && (
        <Preloader
          onComplete={() => setIsLoading(false)}
          onFail={() => setIsLoading(false)}
        />
      )}

      <Header />

      <main>
        <Masthead />
        <Skills />
        <Experience />
        <Work />
        <Contact />
      </main>
    </>
  )
}

export default App
