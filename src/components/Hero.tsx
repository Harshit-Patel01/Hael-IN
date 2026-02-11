import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Hero.css'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const pinnedSectionRef = useRef<HTMLDivElement>(null)
  const word1Ref = useRef<HTMLDivElement>(null)
  const word2Ref = useRef<HTMLDivElement>(null)
  const word3Ref = useRef<HTMLDivElement>(null)
  const explain1Ref = useRef<HTMLParagraphElement>(null)
  const explain2Ref = useRef<HTMLParagraphElement>(null)
  const explain3Ref = useRef<HTMLParagraphElement>(null)
  const orb1Ref = useRef<HTMLDivElement>(null)
  const orb2Ref = useRef<HTMLDivElement>(null)
  const floatingGraphicsRef = useRef<HTMLDivElement>(null)
  const shapeRefs = useRef<(HTMLDivElement | null)[]>([])
  const aboutVisualRef = useRef<HTMLDivElement>(null)
  const bioHeaderRef = useRef<HTMLDivElement>(null)
  const bioMarqueeRef = useRef<HTMLDivElement>(null)
  const blockRefs = useRef<(HTMLDivElement | null)[]>([])

  const getPositions = () => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const isMobile = vw < 768
    const isTablet = vw >= 768 && vw < 1024

    const stackGap = isMobile ? 60 : isTablet ? 80 : 120
    const startPositions = [
      { x: vw / 2, y: vh / 2 - stackGap },
      { x: vw / 2, y: vh / 2 },
      { x: vw / 2, y: vh / 2 + stackGap },
    ]

    let endPositions
    if (isMobile) {
      endPositions = [
        { x: vw * 0.08, y: vh * 0.2 },
        { x: vw * 0.08, y: vh * 0.45 },
        { x: vw * 0.08, y: vh * 0.7 },
      ]
    } else if (isTablet) {
      endPositions = [
        { x: vw * 0.08, y: vh * 0.4 },
        { x: vw * 0.38, y: vh * 0.4 },
        { x: vw * 0.68, y: vh * 0.4 },
      ]
    } else {
      endPositions = [
        { x: vw * 0.1, y: vh * 0.4 },
        { x: vw * 0.4, y: vh * 0.4 },
        { x: vw * 0.7, y: vh * 0.4 },
      ]
    }

    return { startPositions, endPositions }
  }

  // Position words immediately on mount using useLayoutEffect (before paint, prevents flash)
  useLayoutEffect(() => {
    const { startPositions } = getPositions()
    const words = [word1Ref.current, word2Ref.current, word3Ref.current]

    words.forEach((word, i) => {
      if (word) {
        gsap.set(word, {
          x: startPositions[i].x,
          y: startPositions[i].y,
          xPercent: -50,
          yPercent: -50,
        })
      }
    })
  }, [])

  // Block reveal + scroll setup + parallax — runs when loading completes
  useEffect(() => {
    const handleLoaderComplete = () => {
      const { endPositions } = getPositions()
      const words = [word1Ref.current, word2Ref.current, word3Ref.current]
      const explains = [explain1Ref.current, explain2Ref.current, explain3Ref.current]

      // Block reveal animation
      const revealTl = gsap.timeline()
      const revealConfigs = [
        { xPercent: -100 },  // FORGE: left to right
        { xPercent: 100 },   // PROBE: right to left
        { yPercent: -100 }   // MESH: top to bottom
      ]

      blockRefs.current.forEach((block, i) => {
        if (block) {
          revealTl.to(block, {
            ...revealConfigs[i],
            duration: 0.8,
            ease: 'power3.inOut',
          }, i * 0.2)
        }
      })

      // Mouse parallax
      const handleMouseMove = (e: MouseEvent) => {
        const xPos = (e.clientX / window.innerWidth - 0.5) * 2
        const yPos = (e.clientY / window.innerHeight - 0.5) * 2

        gsap.to(orb1Ref.current, {
          x: xPos * 40,
          y: yPos * 40,
          duration: 1.2,
          ease: 'power2.out'
        })
        gsap.to(orb2Ref.current, {
          x: -xPos * 30,
          y: -yPos * 30,
          duration: 1.2,
          ease: 'power2.out'
        })

        shapeRefs.current.forEach((shape, i) => {
          if (shape) {
            const speed = (i + 1) * 0.5
            gsap.to(shape, {
              x: xPos * 20 * speed,
              y: yPos * 15 * speed,
              rotation: xPos * 5,
              duration: 1,
              ease: 'power2.out'
            })
          }
        })
      }

      window.addEventListener('mousemove', handleMouseMove)

      const ctx = gsap.context(() => {
        // Main scroll animation
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: scrollContainerRef.current,
            start: 'top top',
            end: '60% top',
            scrub: 1.5,
            onUpdate: (self) => {
              // Handle scroll hint visibility
              const scrollHint = document.querySelector('.scroll-hint') as HTMLElement
              if (scrollHint) {
                if (self.progress > 0.05) {
                  scrollHint.classList.add('hidden')
                } else {
                  scrollHint.classList.remove('hidden')
                }
              }

              // Handle active section (handled in index.astro)
              // Handle about visual visibility
              const aboutVisual = aboutVisualRef.current
              if (aboutVisual) {
                if (self.progress > 0.4) {
                  aboutVisual.classList.add('visible')
                } else {
                  aboutVisual.classList.remove('visible')
                }
              }
            }
          }
        })

        // Animate words to final positions
        words.forEach((word, i) => {
          if (word) {
            scrollTl.to(word, {
              x: endPositions[i].x,
              y: endPositions[i].y,
              xPercent: 0,
              yPercent: 0,
              ease: 'power2.inOut',
            }, 0)
          }
        })

        // Floating shapes scroll animation
        shapeRefs.current.forEach((shape, i) => {
          if (shape) {
            gsap.to(shape, {
              y: -150 * (i + 1),
              rotation: 360 * (i % 2 === 0 ? 1 : -1),
              scrollTrigger: {
                trigger: scrollContainerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1 + i * 0.3
              }
            })
          }
        })

        // Fade in explanations
        const explainTl = gsap.timeline({
          scrollTrigger: {
            trigger: scrollContainerRef.current,
            start: '50% top',
            end: '80% top',
            scrub: 1,
          }
        })

        explains.forEach((explain, i) => {
          if (explain) {
            gsap.set(explain, { opacity: 0, y: 20 })
            explainTl.to(explain, {
              opacity: 0.6,
              y: 0,
              duration: 1,
              ease: 'power2.out',
            }, i * 0.1)
          }
        })

        // Bio Header Animation (top-left name)
        if (bioHeaderRef.current) {
          gsap.set(bioHeaderRef.current, { opacity: 0, y: -20 })
          explainTl.to(bioHeaderRef.current, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power2.out'
          }, 0)
        }

        // Bio Marquee Animation (scrolling bar)
        if (bioMarqueeRef.current) {
          gsap.set(bioMarqueeRef.current, { opacity: 0, y: 20 })
          explainTl.to(bioMarqueeRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out'
          }, 0.3)
        }

        // About visual scroll animation
        if (aboutVisualRef.current) {
          gsap.to(aboutVisualRef.current, {
            rotation: 30,
            scale: 1.1,
            scrollTrigger: {
              trigger: scrollContainerRef.current,
              start: '40% top',
              end: 'bottom bottom',
              scrub: 2
            }
          })
        }

        // Hide floating elements (code, orbs) when scrolling into Skills section
        const skillsSection = document.getElementById('skills')
        if (skillsSection) {
          // Hide code snippets
          gsap.to('.code-float', {
            opacity: 0,
            y: -50,
            scrollTrigger: {
              trigger: skillsSection,
              start: 'top 80%', // Start fading out before skills section fully arrives
              end: 'top 20%',
              scrub: 1,
              toggleActions: 'play reverse play reverse'
            }
          })

          // Hide orbs
          gsap.to('.orb', {
            opacity: 0,
            scale: 0.5,
            scrollTrigger: {
              trigger: skillsSection,
              start: 'top 90%',
              end: 'top 40%',
              scrub: 1,
              toggleActions: 'play reverse play reverse'
            }
          })

          // Scale down Hero content for stacking effect
          if (scrollContainerRef.current) {
            gsap.to(scrollContainerRef.current, {
              scale: 0.9,
              opacity: 0.5,
              borderRadius: '20px',
              scrollTrigger: {
                trigger: skillsSection,
                start: 'top bottom',
                end: 'top top',
                scrub: true
              }
            })
          }
        }

        // Handle resize
        const handleResize = () => ScrollTrigger.refresh()
        window.addEventListener('resize', handleResize)

        return () => window.removeEventListener('resize', handleResize)
      })

      // Store cleanup function
      return () => {
        revealTl.kill()
        ctx.revert()
        window.removeEventListener('mousemove', handleMouseMove)
      }
    }

    // Listen for loader complete event
    let cleanup: (() => void) | undefined
    const listener = () => {
      cleanup = handleLoaderComplete()
    }

    window.addEventListener('loader-complete', listener)

    return () => {
      window.removeEventListener('loader-complete', listener)
      if (cleanup) cleanup()
    }
  }, [])

  return (
    <>
      {/* Floating Orbs */}
      <div ref={orb1Ref} className="orb orb-1" />
      <div ref={orb2Ref} className="orb orb-2" />

      {/* Floating Code Snippets */}
      <div className="code-float code-1">
{`const forge = async () => {
  await build();
}`}
      </div>
      <div className="code-float code-2">
{`0x7f4a2b...
> probe --deep`}
      </div>
      <div className="code-float code-3">
{`mesh.connect({
  nodes: [...]
})`}
      </div>

      {/* About Section Animated Visual */}
      <div ref={aboutVisualRef} className="about-visual">
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="150" cy="150" r="120" stroke="var(--primary)" strokeWidth="0.5" opacity="0.3" className="visual-orbit" />
          <circle cx="150" cy="150" r="90" stroke="var(--cream)" strokeWidth="0.5" opacity="0.2" className="visual-orbit-reverse" />
          <circle cx="150" cy="150" r="60" stroke="var(--brown-dark)" strokeWidth="0.5" opacity="0.3" className="visual-orbit" />
          <line x1="150" y1="30" x2="150" y2="270" stroke="var(--primary)" strokeWidth="0.5" opacity="0.2" className="visual-line" />
          <line x1="30" y1="150" x2="270" y2="150" stroke="var(--primary)" strokeWidth="0.5" opacity="0.2" className="visual-line" />
          <line x1="60" y1="60" x2="240" y2="240" stroke="var(--cream)" strokeWidth="0.5" opacity="0.15" className="visual-line" />
          <line x1="240" y1="60" x2="60" y2="240" stroke="var(--cream)" strokeWidth="0.5" opacity="0.15" className="visual-line" />
          <polygon points="150,110 185,130 185,170 150,190 115,170 115,130" stroke="var(--primary)" strokeWidth="1" fill="none" opacity="0.4" />
          <polygon points="150,125 170,137 170,163 150,175 130,163 130,137" fill="var(--primary)" opacity="0.1" />
          <g className="visual-orbit">
            <circle cx="150" cy="30" r="8" fill="var(--primary)" opacity="0.6" className="visual-pulse" />
            <circle cx="150" cy="30" r="4" fill="var(--primary)" />
          </g>
          <g className="visual-orbit-reverse">
            <circle cx="60" cy="150" r="6" stroke="var(--cream)" strokeWidth="1" fill="none" opacity="0.6" />
            <circle cx="60" cy="150" r="2" fill="var(--cream)" opacity="0.8" />
          </g>
          <g className="visual-orbit">
            <circle cx="220" cy="220" r="7" fill="var(--brown-dark)" opacity="0.5" className="visual-pulse" style={{animationDelay: '0.5s'}} />
            <circle cx="220" cy="220" r="3" fill="var(--brown-dark)" opacity="0.8" />
          </g>
          <rect x="230" y="70" width="10" height="10" fill="var(--primary)" opacity="0.2" transform="rotate(45 235 75)" className="visual-pulse" style={{animationDelay: '1s'}} />
          <rect x="55" y="210" width="8" height="8" stroke="var(--cream)" strokeWidth="1" fill="none" opacity="0.3" transform="rotate(45 59 214)" />
          <circle cx="150" cy="150" r="15" fill="var(--primary)" opacity="0.15" className="visual-pulse" />
          <circle cx="150" cy="150" r="8" fill="var(--primary)" opacity="0.3" />
          <circle cx="150" cy="150" r="3" fill="var(--cream)" opacity="0.8" />
        </svg>
      </div>

      {/* Floating Graphics - Right Side - TEMPORARILY HIDDEN */}
      {/* <div ref={floatingGraphicsRef} className="floating-graphics">
        <div ref={el => { shapeRefs.current[0] = el }} className="float-shape shape-1">
          <svg viewBox="0 0 80 80" fill="none">
            <rect x="10" y="10" width="60" height="60" stroke="var(--primary)" strokeWidth="1"/>
            <rect x="25" y="25" width="30" height="30" fill="var(--primary)" opacity="0.3"/>
          </svg>
        </div>
        <div ref={el => { shapeRefs.current[1] = el }} className="float-shape shape-2">
          <svg viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="25" stroke="var(--cream)" strokeWidth="1"/>
            <circle cx="30" cy="30" r="10" fill="var(--cream)" opacity="0.2"/>
          </svg>
        </div>
        <div ref={el => { shapeRefs.current[2] = el }} className="float-shape shape-3">
          <svg viewBox="0 0 100 100" fill="none">
            <polygon points="50,10 90,90 10,90" stroke="var(--brown-dark)" strokeWidth="1" fill="none"/>
            <polygon points="50,30 70,70 30,70" fill="var(--brown-dark)" opacity="0.2"/>
          </svg>
        </div>
        <div ref={el => { shapeRefs.current[3] = el }} className="float-shape shape-4">
          <svg viewBox="0 0 50 50" fill="none">
            <line x1="0" y1="25" x2="50" y2="25" stroke="var(--primary)" strokeWidth="1"/>
            <line x1="25" y1="0" x2="25" y2="50" stroke="var(--primary)" strokeWidth="1"/>
            <circle cx="25" cy="25" r="8" stroke="var(--primary)" strokeWidth="1"/>
          </svg>
        </div>
        <div ref={el => { shapeRefs.current[4] = el }} className="float-shape shape-5">
          <svg viewBox="0 0 40 40" fill="none">
            <rect x="5" y="5" width="12" height="12" fill="var(--cream)" opacity="0.3"/>
            <rect x="23" y="5" width="12" height="12" fill="var(--primary)" opacity="0.3"/>
            <rect x="5" y="23" width="12" height="12" fill="var(--brown-dark)" opacity="0.3"/>
            <rect x="23" y="23" width="12" height="12" stroke="var(--cream)" strokeWidth="1"/>
          </svg>
        </div>
      </div> */}

      {/* Scroll Container */}
      <div ref={scrollContainerRef} className="scroll-container" id="home">
        <div ref={pinnedSectionRef} className="pinned-section" id="about">
          <div className="words-container">
            {/* Word 1: FORGE */}
            <div ref={word1Ref} className="word-wrapper">
              <div className="word-text-container">
                <div className="word-text style-1">FORGE</div>
                <div ref={el => { blockRefs.current[0] = el }} className="word-block word-block-1" />
              </div>
              <p ref={explain1Ref} className="word-explain">
                systems from scratch.<br />
                <code>react</code> <code>node</code> <code>typescript</code><br />
                ideas into interfaces.
              </p>
            </div>

            {/* Word 2: PROBE */}
            <div ref={word2Ref} className="word-wrapper">
              <div className="word-text-container">
                <div className="word-text style-2">PROBE</div>
                <div ref={el => { blockRefs.current[1] = el }} className="word-block word-block-2" />
              </div>
              <p ref={explain2Ref} className="word-explain">
                binaries, packets, memory.<br />
                reverse engineering what<br />
                others built — and missed.
              </p>
            </div>

            {/* Word 3: MESH */}
            <div ref={word3Ref} className="word-wrapper">
              <div className="word-text-container">
                <div className="word-text style-3">MESH</div>
                <div ref={el => { blockRefs.current[2] = el }} className="word-block word-block-3" />
              </div>
              <p ref={explain3Ref} className="word-explain">
                cloud with hardware.<br />
                <code>aws</code> <code>k8s</code> <code>iot</code><br />
                everything connected.
              </p>
            </div>
          </div>

          {/* Bio Header - Top Left */}
          <div ref={bioHeaderRef} className="bio-header">
            <span className="bio-label">Hello, I am</span>
            <span className="bio-title">Harshit Singh Patel</span>
          </div>

          {/* Bio Marquee - Scrolling Bar */}
          <div ref={bioMarqueeRef} className="bio-marquee">
            <div className="bio-marquee-track">
              <span className="bio-marquee-text">
                Full-Stack Engineer — Building <span className="highlight">resilient</span>, <span className="highlight">scalable</span>, and <span className="highlight">beautiful</span> digital experiences — From low-level systems to high-level interfaces — Driven by curiosity &amp; code —&nbsp;
              </span>
              <span className="bio-marquee-text">
                Full-Stack Engineer — Building <span className="highlight">resilient</span>, <span className="highlight">scalable</span>, and <span className="highlight">beautiful</span> digital experiences — From low-level systems to high-level interfaces — Driven by curiosity &amp; code —&nbsp;
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero
