import { useRef } from 'react'
import { useEdgeFit, fitTextToWidth } from '../hooks/useEdgeFit'
import { gsap, SplitText, useGSAP, D, S, split } from '../gsap/motion'
import '../styles/Masthead.css'

const WORKS = [
  { title: 'WebEl — Self-Hosted Linux PaaS', year: '2026' },
  { title: 'Global Noida — Client Brokerage', year: '2026' },
  { title: 'Vaayu — Air Quality Assistant', year: '2026' },
  { title: 'AI Evaluator — Answer Sheet Grading', year: '2025' },
]

const RAIL = 'Vinnoventional'

const Masthead = ({ onReady }: { onReady?: () => void }) => {
  const root = useRef<HTMLElement>(null)
  const wordRef = useRef<HTMLHeadingElement>(null)

  useEdgeFit(wordRef, '.masthead__word', 0.35, 185)


  // ---- Entrance choreography -------------------------------
  useGSAP(
    () => {
        // 1. Masthead — mask reveal on the line. The poster unit is the
        //    line; vertical motion keeps kerning intact at wdth 62.
        SplitText.create(wordRef.current!, {
          ...split.lines,
          onSplit(self) {
            fitTextToWidth(wordRef.current, '.masthead__word', 185, 0.35)

            return gsap.from(self.lines, {
              yPercent: 108,
              duration: D.masthead,
              ease: 'poster',
              stagger: S.line,
            })
          },
        })

        // 2. Labels and quotes — char opacity only, never horizontal.
        //    Scoped to this component: the selector must resolve locally or
        //    it would re-split every section's labels on the page.
        gsap.utils.toArray<HTMLElement>('[data-chars]', root.current).forEach((el) => {
          const s = SplitText.create(el, { ...split.chars, charsClass: 'char' })
          gsap.from(s.chars, {
            opacity: 0,
            duration: D.micro,
            ease: 'prod-std',
            stagger: S.char,
            delay: 0.3,
          })
        })

        // 4. The colophon arrives as ONE unit — 0 stagger. It exists to
        //    be read, and staggering something you came to read is a charge
        //    for nothing.
        gsap.from('.colophon', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: D.block,
          ease: 'poster',
          delay: 0.45,
        })
        // ...but its internal dividers draw at a different tempo
        gsap.from('.colophon > *', {
          opacity: 0,
          duration: D.reveal,
          ease: 'prod-std',
          stagger: 0.05,
          delay: 0.55,
        })

        // 5. The rail resolves bottom-to-top, along its own reading axis
        const rail = SplitText.create('.colophon__rail', { ...split.vertical, charsClass: 'char' })
        gsap.from(rail.chars, {
          opacity: 0,
          duration: D.micro,
          ease: 'prod-std',
          stagger: { each: 0.02, from: 'end' },
          delay: 0.6,
        })

      // 6. Infinite ticker runs via pure CSS @keyframes in Masthead.css
      //    so it never pauses or stalls on ScrollTrigger refreshes.

      onReady?.()
    },
    { scope: root },
  )

  // ---- Scroll-linked: three rates, so it reads dimensional ----
  useGSAP(
    () => {
      // useGSAP already provides a scoped, auto-reverted context; nesting
      // another one and passing a ref object crashes querySelectorAll.

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.masthead-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
        tl.to(wordRef.current, { yPercent: 14, ease: 'none' }, 0)
        tl.to('.masthead-rules', { yPercent: -34, ease: 'none' }, 0)
        tl.to('.masthead-quotes', { opacity: 0.25, ease: 'none' }, 0)
    },
    { scope: root },
  )

  return (
    <section ref={root} className="masthead-section" id="home">
      <div className="container masthead-section__stage">
        <div className="masthead-rules" aria-hidden="true">
          <i /><i /><i /><i />
        </div>

        <div className="masthead-top">
          <p className="masthead-hello">
            Hello, I am <em>Harshit Patel</em> — an aspiring cloud platform engineer focused on
            cloud infrastructure, distributed systems, and automated pipelines.
          </p>
          <p className="masthead-status">Available for work</p>
        </div>

        <div className="masthead-stage">
          <h1 ref={wordRef} className="masthead" data-split="masthead">
            <span className="masthead__word">Platform Engineer</span>
          </h1>
        </div>

        <div className="masthead-quotes">
          <blockquote className="masthead-quote">
            A grid is an aid, not a guarantee.
            <cite>Josef Müller-Brockmann, 1961</cite>
          </blockquote>
          <blockquote className="masthead-quote masthead-quote--right">
            Systems from scratch, ideas into interfaces — driven by curiosity &amp; code.
            <cite>Manifesto</cite>
          </blockquote>
        </div>
      </div>

      {/* Ticker — 4 duplicate sets for infinite continuous scrolling without gaps */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1, 2, 3].map((dup) => (
            <div className="ticker__item" key={dup} aria-hidden={dup > 0}>
              <span>AWS</span><span>Kubernetes</span><span>Terraform</span><span>Docker</span>
              <span><em>Platform</em></span><span>Linux</span><span>Helm</span>
              <span><em>GitOps</em></span>
            </div>
          ))}
        </div>
      </div>

      {/* Colophon — the bottom metadata bar */}
      <div className="colophon-wrap">
        <div className="colophon">
          <nav className="colophon__works" aria-label="Selected works">
            <span className="colophon__label" data-chars>Selected list of works</span>
            <ul className="works-list">
              {WORKS.map((w) => (
                <li key={w.title}>
                  <a href="#work" data-cursor="View">{w.title}</a>
                  <time>{w.year}</time>
                </li>
              ))}
            </ul>
          </nav>

          <div className="colophon__vertical">
            <p className="colophon__rail vlabel">{RAIL}</p>
          </div>

          <div className="colophon__note">
            <span className="colophon__label" data-chars>On the work</span>
            <p className="colophon__quote">
              The loneliest moment in someone&rsquo;s life is when they are watching their whole world
              fall apart, and all they can do is stare blankly.
            </p>
          </div>

          <div className="colophon__mark">
            <span className="colophon__label" data-chars>Portfolio</span>
            <span className="colophon__wordmark">
              Harshit<span>.</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Masthead
