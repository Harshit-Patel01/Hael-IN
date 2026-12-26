import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, D } from '../gsap/motion'
import ThemeToggle from './ThemeToggle'
import '../styles/Header.css'

const SECTIONS = [
  { id: 'home', label: 'Index', n: '01' },
  { id: 'skills', label: 'Capabilities', n: '02' },
  { id: 'experience', label: 'Timeline', n: '03' },
  { id: 'work', label: 'Work', n: '04' },
  { id: 'contact', label: 'Contact', n: '05' },
]

const Header = ({ onNavigateSection }: { onNavigateSection?: (id: string) => void }) => {
  const root = useRef<HTMLElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [current, setCurrent] = useState('home')

  // Active section.
  useEffect(() => {
    const visible = new Set<string>()

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visible.add(e.target.id)
          else visible.delete(e.target.id)
        })

        const order = SECTIONS.map((s) => s.id)
        const hit = order.find((id) => visible.has(id))
        if (hit) setCurrent((prev) => (prev === hit ? prev : hit))
      },
      {
        rootMargin: '-40% 0px -59% 0px',
        threshold: 0,
      },
    )

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })

    return () => io.disconnect()
  }, [])

  // Lock scroll while the overlay is up
  useEffect(() => {
    document.documentElement.style.overflow = (open || isClosing) ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open, isClosing])

  const closeMenu = (cb?: () => void) => {
    if (!open || isClosing || !overlay.current) {
      cb?.()
      return
    }
    setIsClosing(true)

    const tl = gsap.timeline({
      onComplete: () => {
        setOpen(false)
        setIsClosing(false)
        cb?.()
      },
    })

    // Items slide up and fade
    tl.to('.overlay__item', {
      yPercent: -35,
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      stagger: 0.02,
    })
      .to('.overlay__foot', { opacity: 0, duration: 0.2 }, 0)
      // Overlay wipes away in the opposite direction (upward exit)
      .to(
        overlay.current,
        { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.45, ease: 'poster' },
        0.1,
      )
  }

  const toggleMenu = () => {
    if (isClosing) return
    if (open) {
      closeMenu()
    } else {
      setOpen(true)
    }
  }

  // Escape closes; focus returns to the burger
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    burgerRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [open, isClosing])

  useGSAP(
    () => {
      if (!open || isClosing || !overlay.current) return

      const tl = gsap.timeline()
      tl.fromTo(
        overlay.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: D.turn, ease: 'poster' },
      )
        .fromTo('.overlay__red', { scaleX: 0 }, { scaleX: 1, duration: D.turn, ease: 'settle' }, 0.12)
        .fromTo(
          '.overlay__item',
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: D.reveal * 3, ease: 'poster', stagger: 0.055 },
          0.2,
        )
        .fromTo(
          '.overlay__idx',
          { xPercent: -110, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: D.block, ease: 'prod-std', stagger: 0.055 },
          0.34,
        )
        .fromTo('.overlay__foot', { opacity: 0 }, { opacity: 1, duration: D.reveal, ease: 'prod-std' }, 0.5)

      return () => tl.kill()
    },
    { dependencies: [open], scope: overlay },
  )

  const go = (id: string) => {
    closeMenu(() => {
      const el = document.getElementById(id)
      if (el) {
        window.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
      } else {
        onNavigateSection?.(id)
      }
    })
  }

  return (
    <>
      <header ref={root} className="header">
        <div className="header__inner">
          <a className="header__brand" href="#home" onClick={(e) => { e.preventDefault(); go('home') }}>
            <span className="header__mark">
              Harshit<span className="header__dot">.</span>
            </span>
            <span className="header__role">Aspiring Cloud Platform Engineer</span>
          </a>

          <nav className="header__nav" aria-label="Sections">
            <ul className="header__links">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="header__link"
                    data-current={current === s.id}
                    onClick={(e) => { e.preventDefault(); go(s.id) }}
                  >
                    <span className="header__link-num" aria-hidden="true">{s.n}</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <ThemeToggle />
            <button
              ref={burgerRef}
              className="burger"
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className="burger__bar" />
              <span className="burger__bar" />
              <span className="burger__bar" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={overlay}
        id="site-menu"
        className="overlay"
        data-open={open || isClosing}
        aria-hidden={!open && !isClosing}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="overlay__red" aria-hidden="true" />
        <ul className="overlay__list">
          {SECTIONS.map((s) => (
            <li key={s.id} className="overlay__item">
              <a
                href={`#${s.id}`}
                className="overlay__link"
                onClick={(e) => { e.preventDefault(); go(s.id) }}
                tabIndex={open ? 0 : -1}
              >
                <span className="overlay__idx">{s.n}</span>
                <span className="overlay__word">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="overlay__foot">
          <a
            className="overlay__email u-ltr"
            href="mailto:Harshit.Patel01@outlook.com"
            data-cursor="Write"
            tabIndex={open ? 0 : -1}
          >
            HARSHIT.PATEL01@OUTLOOK.COM
          </a>
        </div>
      </div>
    </>
  )
}

export default Header
