import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../gsap/motion'
import { fitTextToWidth } from '../hooks/useEdgeFit'
import '../styles/Preloader.css'

const WORD = 'PLATFORM ENGINEER'
const WORD_MAX_PX = 185
const WORD_MAX_VH = 0.35

interface PreloaderProps {
  onComplete: () => void
  /** Called instead of onComplete if the sheet can't be built at all. */
  onFail?: () => void
}

/**
 * "The Cover Sheet"
 *
 * The opening plate is the masthead in miniature: the same four rules, the
 * same condensed word, the same red signal, the same mono data rails. It
 * doesn't invent a second visual language for two seconds and then throw it
 * away — it prefigures the page it is covering.
 *
 * The handoff is the whole point: the loader word is set to the exact same
 * size as the masthead word, in the same box, so at 100% it only has to
 * travel to where the real word sits — no shrink, no jump, no overflow.
 * Only then does the sheet fade, so the word never moves a pixel on the
 * page itself; the page's components simply appear around it.
 */
const Preloader = ({ onComplete, onFail }: PreloaderProps) => {
  const root = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)

  // Same fit as the masthead: same available width (the page's measure,
  // not the full viewport) and the same 460px / one-viewport-height caps.
  // The two words are therefore pixel-identical in size at every viewport,
  // which is what makes the handoff invisible.
  useLayoutEffect(() => {
    const fit = () => {
      const box = wrap.current
      const el = word.current
      if (!box || !el) return

      el.style.fontSize = '100px'
      const probe = el.getBoundingClientRect().width
      if (!probe) return

      const perPx = probe / 100
      const cap = Math.min(WORD_MAX_PX, window.innerHeight * WORD_MAX_VH)
      const next = Math.min((box.clientWidth * 0.997) / perPx, cap)
      if (Number.isFinite(next) && next > 8) {
        el.style.fontSize = `${next}px`
      }
    }

    fit()
    document.fonts?.ready.then(fit)

    let t = 0
    const onResize = () => {
      window.clearTimeout(t)
      t = window.setTimeout(fit, 150)
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.clearTimeout(t)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useGSAP(
    () => {
      const el = root.current
      if (!el) {
        onFail?.()
        return
      }

      const proxy = { v: 0 }
      const write = () => {
        if (count.current) {
          count.current.textContent = String(Math.round(proxy.v)).padStart(3, '0')
        }
      }
      write()

      let exit: gsap.core.Timeline | null = null
      let disposed = false

      const done = () => {
        onComplete()
        ScrollTrigger.refresh()
      }

      // ---- 2. Handoff: the word becomes the masthead word ----------
      // The target has to be the size the page will SETTLE at, not the size
      // it happens to have this frame. The masthead's own fit can land a
      // beat late (webfont swap / SplitText re-split), so measuring now can
      // catch the CSS fallback size and shrink the loader to the wrong
      // number. Re-run the exact same fit here, then measure: both words
      // share one font-size and one box, so the last frame is pixel-exact.
      const handoff = () => {
        const run = () => {
          if (disposed) return
          const sheetWord = el.querySelector<HTMLElement>('.preloader__word')
          const pageHost = document.querySelector<HTMLElement>('.masthead')
          const pageWord = pageHost?.querySelector<HTMLElement>('.masthead__word')

          // Force the masthead to its final fitted size before measuring.
          if (pageHost) fitTextToWidth(pageHost, '.masthead__word', WORD_MAX_PX, WORD_MAX_VH)

          let x = 0
          let y = 0
          let scale = 1
          let canFit = false

          if (sheetWord && pageWord) {
            const a = sheetWord.getBoundingClientRect()
            const b = pageWord.getBoundingClientRect()
            const onScreen = b.width > 0 && b.top < window.innerHeight && b.bottom > 0

            if (a.width > 0 && onScreen) {
              // Width ratio == font-size ratio, because the glyphs are
              // identical. Everything is scaled from the loader's current
              // (larger) size down to the hero's real one.
              scale = b.width / a.width
              x = b.left + b.width / 2 - (a.left + a.width / 2)
              y = b.top + b.height / 2 - (a.top + a.height / 2)
              canFit = Number.isFinite(scale) && scale > 0.2 && scale < 2
            }
          }

          exit = gsap.timeline({ onComplete: done })

          // Rails leave first, so only the word travels.
          exit.to(
            '.preloader__head, .preloader__foot, .preloader__readout, .preloader__meter',
            { opacity: 0, duration: 0.25, ease: 'prod-exit' },
            0,
          )

          if (canFit && sheetWord) {
            exit.to(
              sheetWord,
              {
                x,
                y,
                scale,
                duration: 0.7,
                ease: 'settle',
                transformOrigin: '50% 50%',
              },
              0.05,
            )
          }

          // The sheet itself only fades after the word has landed. Both
          // words are identical and aligned at that point, so the crossfade
          // is invisible; what appears is everything around them.
          exit.to(
            el,
            { opacity: 0, duration: 0.45, ease: 'power2.inOut' },
            canFit ? 0.85 : 0.2,
          )
        }

        // The fit is only meaningful once the webfont is in; otherwise the
        // probe measures the fallback face. Normally already resolved by
        // the time the counter reaches 100.
        if (document.fonts?.status === 'loaded') {
          run()
          return
        }

        let started = false
        const once = () => {
          if (started) return
          started = true
          run()
        }
        document.fonts?.ready.then(once)
        window.setTimeout(once, 600)
      }

      // ---- 1. The plate builds, then the counter runs ----
      const intro = gsap.timeline({ onComplete: handoff })

      intro
        .fromTo(
          '.preloader__grid i',
          { scaleY: 0, transformOrigin: '50% 0%' },
          { scaleY: 1, duration: 0.9, ease: 'settle', stagger: 0.05 },
          0,
        )
        .fromTo(
          '.preloader__char > span',
          { yPercent: 112 },
          { yPercent: 0, duration: 0.8, ease: 'poster', stagger: 0.04 },
          0.05,
        )
        .fromTo(
          '.preloader__head, .preloader__foot',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'prod-std', stagger: 0.08 },
          0.1,
        )
        .fromTo(
          '.preloader__readout',
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: 'prod-std' },
          0.3,
        )
        .to(
          proxy,
          { v: 100, duration: 1.2, ease: 'power2.inOut', onUpdate: write },
          0.3,
        )
        .fromTo(
          '.preloader__fill',
          { scaleX: 0, transformOrigin: '0 50%' },
          { scaleX: 1, duration: 1.2, ease: 'power2.inOut' },
          0.3,
        )

      return () => {
        disposed = true
        intro.kill()
        exit?.kill()
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className="preloader" role="status" aria-live="polite">
      <span className="sr-only">
        Loading — Harshit Patel, aspiring cloud platform engineer
      </span>

      <div className="preloader__grid" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="preloader__head" aria-hidden="true">
        <span>Harshit Patel</span>
        <span>Portfolio — 2026</span>
      </div>

      <div className="preloader__core" aria-hidden="true">
        <div className="preloader__word-wrap" ref={wrap}>
          <div className="preloader__word" ref={word}>
            {[...WORD].map((c, i) => (
              <span className="preloader__char" key={i}>
                <span>{c === ' ' ? '\u00A0' : c}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="preloader__readout">
          <span className="preloader__tag">Aspiring Cloud Platform Engineer</span>
          <span className="preloader__pct">
            <span ref={count}>000</span>
            <span className="preloader__pct-slash">/100</span>
          </span>
        </div>

        <div className="preloader__meter">
          <span className="preloader__fill" />
        </div>
      </div>

      <div className="preloader__foot" aria-hidden="true">
        <span>Setting the grid</span>
        <span>Noida, India — Remote</span>
      </div>
    </div>
  )
}

export default Preloader
