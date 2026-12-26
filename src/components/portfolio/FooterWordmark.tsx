import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Physics2DPlugin } from 'gsap/Physics2DPlugin'
import { CustomEase } from 'gsap/CustomEase'

// Reuse the live site's physics effect without bringing back its global
// SplitText/ScrollTrigger setup or font-resizing callbacks.
gsap.registerPlugin(Physics2DPlugin, CustomEase)
CustomEase.create('applepiee-return', 'M0,0 C0.23,1 0.32,1 1,1')

const NAME = 'Harshit'

export default function FooterWordmark() {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const arrivalRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const button = buttonRef.current
    const arrival = arrivalRef.current
    if (!button || !arrival) return
    const chars = Array.from(button.querySelectorAll<HTMLElement>('.closing-letter'))
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let hasArrived = false
    let dispose = () => {}

    const configure = () => {
      dispose()
      button.disabled = preference.matches
      if (preference.matches) return

      const clones = new Set<HTMLElement>()
      const running = new Set<gsap.core.Animation>()
      const layer = document.createElement('div')
      layer.className = 'wordmark-flight-layer'
      layer.setAttribute('aria-hidden', 'true')
      document.body.appendChild(layer)
      let entrance: Animation | undefined
      let lastToss = -Infinity
      let touchY: number | null = null

      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || hasArrived) return
        hasArrived = true
        observer.disconnect()
        entrance = arrival.animate(
          [
            { transform: 'translateY(100%)', opacity: 0.7 },
            { transform: 'translateY(0)', opacity: 1 },
          ],
          { duration: 1100, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
        )
      }, { threshold: 0.05 })
      if (!hasArrived) observer.observe(button)

      const toss = (picked?: HTMLElement) => {
        if (clones.size >= 4 || document.querySelector('dialog[open]')) return
        const available = chars.filter((char) => char.dataset.tossing !== 'true')
        const char = picked ?? available[Math.floor(Math.random() * available.length)]
        if (!char || char.dataset.tossing === 'true') return
        const rect = char.getBoundingClientRect()
        if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) return

        const style = getComputedStyle(char)
        const clone = document.createElement('span')
        clone.className = 'wordmark-flight'
        clone.textContent = char.textContent
        clone.setAttribute('aria-hidden', 'true')
        Object.assign(clone.style, {
          left: `${rect.left}px`, top: `${rect.top}px`,
          width: `${rect.width}px`, height: `${rect.height}px`,
          fontFamily: style.fontFamily, fontSize: style.fontSize,
          fontWeight: style.fontWeight, fontStretch: style.fontStretch,
          fontVariationSettings: style.fontVariationSettings,
          fontKerning: style.fontKerning, lineHeight: style.lineHeight,
          letterSpacing: style.letterSpacing, textTransform: style.textTransform,
          color: style.color,
        })
        layer.appendChild(clone)
        clones.add(clone)
        char.dataset.tossing = 'true'
        gsap.set(char, { opacity: 0, yPercent: 105 })
        gsap.set(clone, { x: 0, y: 0, rotation: 0, scaleY: 1, transformOrigin: '50% 80%' })

        const velocity = gsap.utils.random(0.78, 1.12) * window.innerHeight
        const angle = gsap.utils.random(-118, -62)
        const gravity = window.innerHeight * 1.65
        const vy = Math.sin(angle * Math.PI / 180) * velocity
        const fall = Math.max(120, window.innerHeight + rect.height - rect.top + 40)
        const duration = Math.min(2.4, Math.max(1, (-vy + Math.sqrt(vy * vy + 2 * gravity * fall)) / gravity))
        // Ink replaces the old red flight colour: red would disappear
        // against the redesigned footer's red field.
        const ink = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()
        const flight = gsap.timeline({
          onComplete: () => {
            clone.remove()
            clones.delete(clone)
            running.delete(flight)
          },
        })
        running.add(flight)
        flight
          .to(clone, { y: 14, scaleY: 0.9, duration: 0.08, ease: 'none' })
          .to(clone, {
            physics2D: { velocity, angle, gravity },
            scaleY: 1, rotation: gsap.utils.random(-75, 75),
            duration, ease: 'none',
          })
          .to(clone, { color: ink, duration: 0.14, ease: 'applepiee-return' }, 0.08)

        const recovery = gsap.to(char, {
          opacity: 1, yPercent: 0, duration: 0.65, delay: 0.32,
          ease: 'applepiee-return',
          onComplete: () => {
            delete char.dataset.tossing
            running.delete(recovery)
          },
        })
        running.add(recovery)
      }

      const click = (event: MouseEvent) => {
        const picked = (event.target as HTMLElement).closest<HTMLElement>('.closing-letter')
        toss(picked ?? undefined)
      }
      const overscroll = () => {
        const rect = button.getBoundingClientRect()
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5
        const now = performance.now()
        if (!atBottom || rect.bottom < 0 || rect.top > window.innerHeight || now - lastToss < 180) return
        lastToss = now
        toss()
      }
      const wheel = (event: WheelEvent) => {
        if (!event.ctrlKey && !event.metaKey && event.deltaY > 8) overscroll()
      }
      const touchStart = (event: TouchEvent) => {
        touchY = event.touches.length === 1 ? event.touches[0].clientY : null
      }
      const touchMove = (event: TouchEvent) => {
        if (touchY !== null && event.touches.length === 1 && touchY - event.touches[0].clientY > 18) overscroll()
      }

      button.addEventListener('click', click)
      window.addEventListener('wheel', wheel, { passive: true })
      window.addEventListener('touchstart', touchStart, { passive: true })
      window.addEventListener('touchmove', touchMove, { passive: true })
      dispose = () => {
        observer.disconnect()
        entrance?.cancel()
        button.removeEventListener('click', click)
        window.removeEventListener('wheel', wheel)
        window.removeEventListener('touchstart', touchStart)
        window.removeEventListener('touchmove', touchMove)
        running.forEach((animation) => animation.kill())
        running.clear()
        clones.forEach((clone) => clone.remove())
        clones.clear()
        layer.remove()
        chars.forEach((char) => {
          char.style.removeProperty('transform')
          char.style.removeProperty('opacity')
          delete char.dataset.tossing
        })
      }
    }

    configure()
    preference.addEventListener('change', configure)
    return () => {
      preference.removeEventListener('change', configure)
      dispose()
    }
  }, [])

  return (
    <div className="closing-word">
      <button ref={buttonRef} className="closing-word__button" type="button" aria-label="Toss a letter from Harshit" title="Click a letter to toss it">
        <span className="closing-word__mask" aria-hidden="true">
          <span ref={arrivalRef} className="closing-word__arrival">
            {[...NAME].map((letter, index) => <span className="closing-letter" key={index}>{letter}</span>)}
          </span>
        </span>
      </button>
      <p className="closing-word__hint">Try Clicking a letter</p>
    </div>
  )
}
