import { useRef } from 'react'
import { gsap, SplitText, useGSAP, D, S, split } from '../gsap/motion'
import Section from './Section'
import { useEdgeFit, fitTextToWidth } from '../hooks/useEdgeFit'
import '../styles/Contact.css'

const CHANNELS = [
  { name: 'GitHub', handle: 'Harshit-Patel01', url: 'https://github.com/Harshit-Patel01' },
  { name: 'LinkedIn', handle: 'Harshit-Patel01', url: 'https://linkedin.com/in/Harshit-Patel01' },
]

const Contact = () => {
  const root = useRef<HTMLDivElement>(null)
  const emailRef = useRef<HTMLAnchorElement>(null)
  const markRef = useRef<HTMLParagraphElement>(null)

  // The closing wordmark bleeds edge to edge, same as the masthead
  useEdgeFit(markRef, '.masthead__word', 0.3, 320)

  useGSAP(
    () => {
      if (!root.current) return
      const offs: Array<() => void> = []

      // 1. The email is the page's single magnetic element.
      const email = emailRef.current
      if (email && !window.matchMedia('(pointer: coarse)').matches) {
        const label = email.querySelector<HTMLElement>('.contact__mail-label')
        const R = 140
        const STRENGTH = 0.3

        const xTo = gsap.quickTo(email, 'x', { duration: 0.5, ease: 'power3' })
        const yTo = gsap.quickTo(email, 'y', { duration: 0.5, ease: 'power3' })
        const lx = label ? gsap.quickTo(label, 'x', { duration: 0.6, ease: 'power3' }) : null
        const ly = label ? gsap.quickTo(label, 'y', { duration: 0.6, ease: 'power3' }) : null

        const move = (e: PointerEvent) => {
          const r = email.getBoundingClientRect()
          const dx = e.clientX - (r.left + r.width / 2)
          const dy = e.clientY - (r.top + r.height / 2)
          if (Math.hypot(dx, dy) < R) {
            xTo(dx * STRENGTH)
            yTo(dy * STRENGTH)
            lx?.(dx * STRENGTH * 0.45)
            ly?.(dy * STRENGTH * 0.45)
          } else {
            xTo(0)
            yTo(0)
            lx?.(0)
            ly?.(0)
          }
        }
        const leave = () => {
          gsap.to([email, ...(label ? [label] : [])], {
            x: 0,
            y: 0,
            duration: D.bg,
            ease: 'poster',
          })
        }

        window.addEventListener('pointermove', move, { passive: true })
        email.addEventListener('pointerleave', leave)
        offs.push(() => {
          window.removeEventListener('pointermove', move)
          email.removeEventListener('pointerleave', leave)
        })
      }

      // 2. The closing wordmark — one line settle, plus interactive Physics2D letter toss
      //    on click or bottom-of-page overscroll.
      let markChars: HTMLElement[] = []
      const activeClones = new Set<HTMLElement>()

      SplitText.create('.contact__mark', {
        type: 'lines,words,chars',
        mask: 'lines',
        autoSplit: true,
        aria: 'auto',
        tag: 'span',
        charsClass: 'contact__mark-char',
        onSplit(self) {
          fitTextToWidth(markRef.current, '.masthead__word', 320, 0.3)
          markChars = self.chars as HTMLElement[]
          return gsap.from(self.lines, {
            yPercent: 108,
            duration: D.masthead,
            ease: 'settle',
            stagger: S.line,
            scrollTrigger: { trigger: root.current, start: 'top 60%', once: true },
          })
        },
      })

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const tossChar = (picked?: HTMLElement) => {
        if (reducedMotion || !markChars.length) return
        const pool = markChars.filter((c) => c.dataset.tossing !== '1')
        const char = picked && picked.dataset.tossing !== '1' ? picked : gsap.utils.random(pool)
        if (!char) return

        const rect = char.getBoundingClientRect()
        if (!rect.width || !rect.height) return

        const wordEl = markRef.current?.querySelector<HTMLElement>('.masthead__word') ?? char
        const cs = getComputedStyle(wordEl)

        const clone = document.createElement('span')
        clone.className = 'contact__mark-clone'
        clone.setAttribute('aria-hidden', 'true')
        clone.textContent = char.textContent
        clone.style.left = `${rect.left}px`
        clone.style.top = `${rect.top}px`
        clone.style.width = `${rect.width}px`
        clone.style.height = `${rect.height}px`
        clone.style.fontFamily = cs.fontFamily
        clone.style.fontSize = cs.fontSize
        clone.style.fontWeight = cs.fontWeight
        clone.style.fontStretch = cs.fontStretch
        clone.style.fontVariationSettings = cs.fontVariationSettings
        clone.style.lineHeight = cs.lineHeight
        clone.style.letterSpacing = cs.letterSpacing
        clone.style.textTransform = cs.textTransform
        clone.style.color = cs.color
        document.body.appendChild(clone)
        activeClones.add(clone)

        char.dataset.tossing = '1'
        gsap.set(char, { opacity: 0, yPercent: 108 })
        gsap.set(clone, { x: 0, y: 0, rotation: 0, scaleY: 1, transformOrigin: '50% 80%' })

        const velocity = gsap.utils.random(0.78, 1.12) * window.innerHeight
        const angle = gsap.utils.random(-118, -62)
        const gravity = window.innerHeight * 1.65
        const rotation = gsap.utils.random(-75, 75)
        const windup = 14
        const vy = Math.sin((angle * Math.PI) / 180) * velocity
        const fall = Math.max(120, window.innerHeight + rect.height - rect.top + 40)
        const flight = Math.min(2.2, Math.max(0.9, (-vy + Math.sqrt(vy * vy + 2 * gravity * fall)) / gravity))

        const redColor = getComputedStyle(document.documentElement).getPropertyValue('--red').trim() || '#D6001C'
        gsap
          .timeline({
            onComplete: () => {
              clone.remove()
              activeClones.delete(clone)
            },
          })
          .to(clone, { y: windup, scaleY: 0.9, duration: 0.08, ease: 'power1.in' })
          .to(clone, {
            physics2D: { velocity, angle, gravity },
            scaleY: 1,
            rotation,
            duration: flight,
            ease: 'none',
          })
          .to(clone, { color: redColor, duration: 0.16, ease: 'power1.out' }, 0.08)

        gsap.to(char, {
          opacity: 1,
          yPercent: 0,
          duration: 0.6,
          delay: 0.35,
          ease: 'poster',
          onComplete: () => {
            delete char.dataset.tossing
          },
        })
      }

      const markEl = markRef.current
      if (markEl && !reducedMotion) {
        const onMarkClick = (e: MouseEvent) => {
          const direct = (e.target as HTMLElement | null)?.closest<HTMLElement>('.contact__mark-char')
          if (direct) {
            tossChar(direct)
            return
          }
          const nearest = markChars.reduce<HTMLElement | undefined>((best, cur) => {
            if (!best) return cur
            const br = best.getBoundingClientRect()
            const cr = cur.getBoundingClientRect()
            const bd = Math.abs(e.clientX - (br.left + br.width / 2))
            const cd = Math.abs(e.clientX - (cr.left + cr.width / 2))
            return cd < bd ? cur : best
          }, undefined)
          tossChar(nearest)
        }

        let lastToss = 0
        let touchStartY = 0
        const atBottom = () =>
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4

        const maybeOverscrollToss = () => {
          const now = performance.now()
          if (now - lastToss < 110) return
          lastToss = now
          tossChar()
        }

        const onWheel = (e: WheelEvent) => {
          if (e.deltaY > 8 && atBottom()) maybeOverscrollToss()
        }
        const onTouchStart = (e: TouchEvent) => {
          touchStartY = e.touches[0]?.clientY ?? 0
        }
        const onTouchMove = (e: TouchEvent) => {
          const curY = e.touches[0]?.clientY ?? touchStartY
          if (touchStartY - curY > 18 && atBottom()) maybeOverscrollToss()
        }

        markEl.addEventListener('click', onMarkClick)
        window.addEventListener('wheel', onWheel, { passive: true })
        window.addEventListener('touchstart', onTouchStart, { passive: true })
        window.addEventListener('touchmove', onTouchMove, { passive: true })

        offs.push(() => {
          markEl.removeEventListener('click', onMarkClick)
          window.removeEventListener('wheel', onWheel)
          window.removeEventListener('touchstart', onTouchStart)
          window.removeEventListener('touchmove', onTouchMove)
          activeClones.forEach((c) => c.remove())
          activeClones.clear()
        })
      }

      // 3. Channel rows — the row wipes in on scaleX, then its label chars resolve.
      gsap.utils.toArray<HTMLElement>('.contact__channel', root.current).forEach((row) => {
        gsap.from(row, {
          scaleX: 0,
          transformOrigin: '0 50%',
          duration: D.block,
          ease: 'prod-std',
          scrollTrigger: { trigger: row, start: 'top 92%', once: true },
        })
        const nameEl = row.querySelector('.contact__channel-name')
        if (!nameEl) return
        const s = SplitText.create(nameEl, { ...split.chars, charsClass: 'char' })
        gsap.from(s.chars, {
          opacity: 0,
          duration: D.micro,
          ease: 'prod-std',
          stagger: S.char,
          scrollTrigger: { trigger: row, start: 'top 92%', once: true },
        })
      })

      return () => offs.forEach((off) => off())
    },
    { scope: root },
  )

  return (
    <Section
      id="contact"
      index="05"
      label="Get in touch"
      variant="settle"
      title={
        <>
          Let&rsquo;s build
          <br />
          <em>something</em>
        </>
      }
      lede="Have a project in mind, or want to collaborate? I’m always open to discussing new ideas, cloud architecture, and opportunities to build resilient systems."
    >
      <div ref={root} className="contact">
        <div className="contact__actions">
          {/* The page's one magnetic element */}
          <a
            ref={emailRef}
            className="contact__mail"
            href="mailto:Harshit.Patel01@outlook.com"
            data-cursor="Write"
          >
            <span className="contact__mail-label">Harshit.Patel01@outlook.com</span>
            <span className="contact__mail-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 19L19 5M19 5H5M19 5V19" />
              </svg>
            </span>
          </a>

          <ul className="contact__channels">
            {CHANNELS.map((c) => (
              <li key={c.name}>
                <a
                  className="contact__channel"
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Visit"
                >
                  <span className="contact__channel-name">{c.name}</span>
                  <span className="contact__channel-handle">{c.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* The closing wordmark — a second edition of the masthead */}
        <p ref={markRef} className="contact__mark masthead" data-cursor="Toss">
          <span className="masthead__word masthead__word--ink">Harshit</span>
        </p>

        {/* Imprint */}
        <div className="contact__imprint">
          <span className="label">Built with curiosity &amp; code</span>
          <span className="label">Noida, India — Remote</span>
          <span className="label">© 2026</span>
        </div>
      </div>
    </Section>
  )
}

export default Contact
