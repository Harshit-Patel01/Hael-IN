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
import Footer from './components/Footer'
import LegalPage from './components/LegalPage'
import './styles/global.css'

const SECTIONS = ['home', 'skills', 'experience', 'work', 'contact']

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const readRoute = (): '/' | '/privacy' | '/terms' => {
  if (typeof window === 'undefined') return '/'
  const p = window.location.pathname.replace(/\/+$/, '') || '/'
  if (p === '/privacy') return '/privacy'
  if (p === '/terms') return '/terms'
  return '/'
}

function App() {
  const [route, setRoute] = useState<'/' | '/privacy' | '/terms'>(readRoute)
  const [isLoading, setIsLoading] = useState(
    () => route === '/' && !prefersReducedMotion(),
  )

  // Sections settle onto their boundaries with an eased scroll, rather
  // than the instant teleport CSS scroll-snap performs.
  useSectionSnap(SECTIONS, route === '/' && !isLoading)

  useEffect(() => {
    const onPop = () => setRoute(readRoute())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (path: string, hashId?: string) => {
    const next = path === '/privacy' ? '/privacy' : path === '/terms' ? '/terms' : '/'
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next)
      setRoute(next)
    }
    if (next !== '/') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    if (hashId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hashId)
        if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Failsafe so scroll lock is never held past 1.8s
  useEffect(() => {
    if (!isLoading) return
    const failsafe = window.setTimeout(() => setIsLoading(false), 1800)
    return () => window.clearTimeout(failsafe)
  }, [isLoading])

  // Lock scroll during the intro only
  useEffect(() => {
    document.documentElement.style.overflow = isLoading ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [isLoading])

  useEffect(() => {
    if (!prefersReducedMotion()) return
    ScrollTrigger.getAll().forEach((st) => st.kill())
    document.documentElement.classList.add('fonts-ready', 'reduced-motion')
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Cursor />
      <Artifacts />

      {isLoading && (
        <Preloader
          onComplete={() => setIsLoading(false)}
          onFail={() => setIsLoading(false)}
        />
      )}

      <Header
        onNavigateSection={(id) => {
          if (route !== '/') navigate('/', id)
        }}
      />

      <main id="main-content">
        {route === '/' ? (
          <>
            <Masthead />
            <Skills />
            <Experience />
            <Work />
            <Contact />
          </>
        ) : (
          <LegalPage
            kind={route === '/privacy' ? 'privacy' : 'terms'}
            onBack={() => navigate('/')}
          />
        )}
      </main>

      <Footer onNavigate={(path) => navigate(path)} />
    </>
  )
}

export default App
