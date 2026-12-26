import { useRef } from 'react'
import Navigation from './components/portfolio/Navigation'
import Opening from './components/portfolio/Opening'
import Capabilities from './components/portfolio/Capabilities'
import Journey from './components/portfolio/Journey'
import Projects from './components/portfolio/Projects'
import Contact from './components/portfolio/Contact'
import { usePortfolioMotion } from './hooks/usePortfolioMotion'
import './styles/applepiee.css'

function App() {
  const main = useRef<HTMLElement>(null)
  const navigation = usePortfolioMotion(main)
  return (
    <>
      <a className="skip-link" href="#main" onClick={navigation.onAnchorClick}>Skip to content</a>
      <Navigation navigation={navigation} />
      <main id="main" ref={main} onClick={navigation.onAnchorClick}>
        <div className="scroll-progress" aria-hidden="true" />
        <Opening />
        <Capabilities />
        <Journey />
        <Projects />
        <Contact />
      </main>
    </>
  )
}

export default App
