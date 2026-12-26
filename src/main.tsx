import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'
import { waitForFonts } from './gsap/fonts'

// Resolve the theme BEFORE first paint, so there is no flash of the wrong
// palette on load. The toggle's own state reads from the same source.
const saved = localStorage.getItem('theme')
const initial =
  saved === 'dark' || saved === 'light'
    ? saved
    : window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
document.documentElement.setAttribute('data-theme', initial)

// Marks that JS is running, which is what gates the anti-FOUC rule. If JS
// never runs, that rule never applies and the content stays visible.
document.documentElement.classList.add('js-enabled')

// Resolve fonts here, at the app root, NOT inside the preloader. The
// preloader is skipped entirely under reduced motion — if the gate lived
// there, `.fonts-ready` would never be added and every [data-split]
// element would sit at opacity:0 forever, which is a blank page.
void waitForFonts()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
