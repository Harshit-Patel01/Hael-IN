import { useState } from 'react'
import '../styles/ThemeToggle.css'

type Theme = 'dark' | 'light'

/**
 * Read the OS preference once, at module scope, so the initial state is
 * correct on first render. Doing this in an effect would set state after
 * paint, which is a cascading render and a visible theme flash.
 */
function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const saved = localStorage.getItem('theme') as Theme | null
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>(readInitialTheme)

  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  const toggle = () => {
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  }

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      data-next={next}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
    >
      <span className="theme-toggle__swatch" aria-hidden="true" />
      <span className="theme-toggle__text">{next}</span>
    </button>
  )
}

export default ThemeToggle
