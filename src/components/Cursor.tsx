import { useRef } from 'react'
import { gsap, useGSAP, D } from '../gsap/motion'
import '../styles/Cursor.css'

const Cursor = () => {
  const root = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(pointer: coarse)').matches) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const dotEl = dot.current
      const ringEl = ring.current
      const labelEl = label.current
      if (!dotEl || !ringEl || !labelEl) return

      // quickTo reuses ONE internal tween instead of allocating 60/sec.
      // The dot tracks tightly; the ring lags. The label centers inside the ring.
      const dX = gsap.quickTo(dotEl, 'x', { duration: 0.08, ease: 'power3' })
      const dY = gsap.quickTo(dotEl, 'y', { duration: 0.08, ease: 'power3' })
      const rX = gsap.quickTo(ringEl, 'x', { duration: 0.55, ease: 'power3' })
      const rY = gsap.quickTo(ringEl, 'y', { duration: 0.55, ease: 'power3' })

      const move = (e: PointerEvent) => {
        dX(e.clientX)
        dY(e.clientY)
        rX(e.clientX)
        rY(e.clientY)
      }

      // Contextual states, read from data attributes. Vocabulary is kept to
      // a few words so it stays a signal rather than decoration.
      const setState = (text: string, tone: string) => {
        ringEl.dataset.tone = tone
        labelEl.textContent = text
        const big = text.length > 0
        const pad = big ? 28 : 12
        gsap.to(ringEl, {
          width: big ? 56 : 24,
          height: big ? 56 : 24,
          margin: `${-pad}px 0 0 ${-pad}px`,
          borderColor: tone === 'ink' ? 'var(--paper)' : 'var(--red)',
          duration: D.micro,
          ease: 'prod-std',
        })
        gsap.to(ringEl, { scale: 1, duration: D.block, ease: 'poster' })
        gsap.to(labelEl, {
          autoAlpha: big ? 1 : 0,
          scale: 1,
          duration: D.block * 0.75,
          ease: 'poster',
        })
      }

      const onOver = (e: Event) => {
        const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
        if (!target) return
        setState(target.dataset.cursor ?? '', target.dataset.cursorTone ?? 'red')
      }

      const onDown = () => gsap.to(ringEl, { scale: 0.72, duration: 0.15 })
      const onUp = () => gsap.to(ringEl, { scale: 1, duration: 0.25 })
      const onLeave = () => gsap.to([dotEl, ringEl], { autoAlpha: 0, duration: 0.2 })
      const onEnter = () => gsap.to([dotEl, ringEl], { autoAlpha: 1, duration: 0.2 })

      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerover', onOver)
      document.addEventListener('mousedown', onDown)
      document.addEventListener('mouseup', onUp)
      document.addEventListener('mouseleave', onLeave)
      document.addEventListener('mouseenter', onEnter)

      // Only now is it safe to remove the native cursor. The stylesheet hides
      // it behind this class, so if this component ever fails to attach, the
      // user gets a working system cursor instead of none at all.
      document.documentElement.classList.add('has-cursor')

      return () => {
        window.removeEventListener('pointermove', move)
        document.removeEventListener('pointerover', onOver)
        document.removeEventListener('mousedown', onDown)
        document.removeEventListener('mouseup', onUp)
        document.removeEventListener('mouseleave', onLeave)
        document.removeEventListener('mouseenter', onEnter)
        document.documentElement.classList.remove('has-cursor')
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden="true">
      <div ref={ring} className="cursor-ring" data-tone="red">
        <span ref={label} className="cursor-label" />
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  )
}

export default Cursor
