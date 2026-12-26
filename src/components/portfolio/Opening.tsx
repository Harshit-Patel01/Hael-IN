import { useRef, useState } from 'react'
import { gsap, PORTFOLIO_EASE, useGSAP } from '../../gsap/portfolio'

const DISPLAY_FONT = '700 112px "Red Hat Display"'
const DISPLAY_TEXT = 'PLATFORM ENGINEER'
const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' '])

export default function Opening() {
  const opening = useRef<HTMLElement>(null)
  const [imageFailed, setImageFailed] = useState(false)

  useGSAP(() => {
    const host = opening.current
    if (!host) return

    // Only a ready font may seed an entrance in this first layout phase.
    // A cold/failed font stays readable; its eventual load never re-hides text.
    const fontReady = document.fonts?.check(DISPLAY_FONT, DISPLAY_TEXT) ?? false
    if (document.fonts) void document.fonts.load(DISPLAY_FONT, DISPLAY_TEXT).catch(() => undefined)

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (!fontReady || preference.matches || Math.abs(window.scrollY) > 1
      || window.location.hash || navigation?.type === 'back_forward' || document.hidden) return

    const words = host.querySelectorAll<HTMLElement>('.opening__word')
    if (words.length !== 2) return

    let disposed = false
    let settled = false
    const listeners = new AbortController()
    const intro = gsap.timeline({ paused: true, defaults: { ease: PORTFOLIO_EASE } })

    // This timeline owns only the inner words. The outer title surface remains
    // available to the independent scroll/parallax owner.
    intro.fromTo(words[0],
      { yPercent: 28, rotationX: 10, opacity: 0.75 },
      { yPercent: 0, rotationX: 0, opacity: 1, duration: 0.6, immediateRender: true }, 0)
      .fromTo(words[1],
        { yPercent: 22, rotationX: 8, opacity: 0.8 },
        { yPercent: 0, rotationX: 0, opacity: 1, duration: 0.5, immediateRender: true }, 0.1)

    const settle = () => {
      if (disposed || settled) return
      settled = true
      listeners.abort()
      // Revert restores the readable, untransformed JSX/CSS state, including
      // during a preference change or an interrupted first-view entrance.
      intro.revert()
    }
    const onPreferenceChange = () => { if (preference.matches) settle() }
    const onScroll = () => { if (Math.abs(window.scrollY) > 1) settle() }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest('input, textarea, select, [contenteditable]')) return
      if (SCROLL_KEYS.has(event.key)) settle()
    }
    const onNavigationClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const target = event.target instanceof Element ? event.target : null
      const anchor = target?.closest<HTMLAnchorElement>('a[href]')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
      const destination = new URL(anchor.href, window.location.href)
      if (destination.origin === window.location.origin && destination.pathname === window.location.pathname
        && destination.search === window.location.search && destination.hash) settle()
    }
    const onVisibilityChange = () => { if (document.hidden) settle() }
    const passive = { passive: true, signal: listeners.signal }
    const capture = { capture: true, signal: listeners.signal }

    preference.addEventListener('change', onPreferenceChange, { signal: listeners.signal })
    window.addEventListener('wheel', settle, { ...passive, capture: true })
    window.addEventListener('touchstart', settle, { ...passive, capture: true })
    window.addEventListener('scroll', onScroll, passive)
    window.addEventListener('keydown', onKeyDown, capture)
    window.addEventListener('click', onNavigationClick, capture)
    window.addEventListener('hashchange', settle, { signal: listeners.signal })
    window.addEventListener('popstate', settle, { signal: listeners.signal })
    window.addEventListener('pagehide', settle, { signal: listeners.signal })
    document.addEventListener('visibilitychange', onVisibilityChange, { signal: listeners.signal })
    intro.eventCallback('onComplete', settle)
    intro.play(0)

    return () => {
      disposed = true
      listeners.abort()
      // useGSAP reverts this scoped timeline, including Strict Mode teardown.
    }
  }, { scope: opening })

  return (
    <section ref={opening} id="home" className="opening page-width" aria-labelledby="opening-title">
      <div className="opening__intro">
        <p>Harshit Patel. Aspiring Cloud Platform Engineer.</p>
        <p>Available for work · Noida, India</p>
      </div>
      <div className="opening__title-surface">
        <h1 id="opening-title" aria-label="Platform Engineer">
          <span className="opening__word-mask" aria-hidden="true"><span className="opening__word">Platform</span></span>
          {' '}
          <span className="opening__word-mask" aria-hidden="true"><span className="opening__word">Engineer</span></span>
        </h1>
      </div>
      <div className="opening__body grid-12">
        <div className="opening__copy">
          <h2>GitHub apps.<br />Your Linux host.</h2>
          <p>I build cloud infrastructure, distributed systems, and automated pipelines. WebEl turns a Raspberry Pi or Linux host into a self-hosted PaaS.</p>
          <a className="button" href="#webel">Explore WebEl <span aria-hidden="true">↗</span></a>
          <p className="opening__note">For teams building platforms and clients shipping websites. The work is below.</p>
        </div>
        <figure className="opening__proof">
          <a className="opening__image" href="https://github.com/Harshit-Patel01/WebEl" target="_blank" rel="noopener noreferrer" aria-label="Open the WebEl repository on GitHub">
            {imageFailed ? (
              <p className="media-fallback">The WebEl preview couldn’t load. Visit the project repository instead.</p>
            ) : (
              <img src="/webel.png" width="1919" height="988" fetchPriority="high" decoding="async" onError={() => setImageFailed(true)} alt="WebEl's OpenDeploy dashboard on a Raspberry Pi. Nginx, Cloudflare, system status, deployed projects and request logs." />
            )}
          </a>
          <figcaption>
            <span>WebEl / OpenDeploy. Actual repository screen.</span>
            <a className="text-link" href="https://github.com/Harshit-Patel01/WebEl" target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">↗</span></a>
          </figcaption>
        </figure>
      </div>
      <div className="opening__route" aria-label="WebEl deployment architecture">
        <span>Inside WebEl</span>
        <p>GitHub source <span aria-hidden="true">→</span> LXD containers <span aria-hidden="true">→</span> Nginx <span aria-hidden="true">→</span> Cloudflare Tunnel</p>
      </div>
    </section>
  )
}
