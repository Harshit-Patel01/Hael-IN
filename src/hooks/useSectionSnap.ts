import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '../gsap/motion'

/**
 * Smooth section snapping.
 *
 * CSS `scroll-snap-type` is deliberately not used: it has no duration and
 * no easing, so it teleports between sections and reads as a glitch. This
 * eases the settle instead.
 *
 * The contract:
 *  - the user scrolls freely at all times; nothing is ever trapped
 *  - once the gesture stops (debounced), the page eases to the nearest
 *    section boundary
 *  - any new input during the settle kills it immediately, so the page can
 *    never fight the user for control
 *
 * That last point is the whole safety story, which is why this does not use
 * ScrollToPlugin: its `autoKill` is the only thing keeping a running tween
 * from stealing the scroll back, and animating a plain proxy drives
 * `window.scrollTo` per frame with the kill handled explicitly here.
 */
export function useSectionSnap(ids: string[], enabled = true) {
  useEffect(() => {
    if (!enabled) return
    // Momentum scrolling on touch has its own idea of where to stop, and
    // snapping on top of it feels like the page fighting the finger.
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let idle: number | undefined
    let tween: gsap.core.Tween | null = null

    const stops = () =>
      ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => !!el)
        .map((el) => el.offsetTop)

    const settle = () => {
      const sectionEls = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => !!el)

      if (sectionEls.length < 2) return

      // If sections are taller than the screen, snapping traps the reader mid-content
      if (sectionEls.some((el) => el.offsetHeight > window.innerHeight * 1.2)) return

      const points = sectionEls.map((el) => el.offsetTop)

      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return

      const y = window.scrollY
      let best = points[0]
      let bestDist = Infinity
      for (const p of points) {
        const d = Math.abs(p - y)
        if (d <= bestDist) {
          bestDist = d
          best = p
        }
      }

      // Already parked on a boundary: do nothing.
      if (bestDist < 6) return

      // Proximity guard: only settle if the gesture stopped close to a boundary (within 30% vh).
      // If the user stopped mid-section to read, do not pull them away.
      if (bestDist > window.innerHeight * 0.3) return

      const target = Math.max(0, Math.min(best, max))
      const proxy = { y }

      tween?.kill()
      tween = gsap.to(proxy, {
        y: target,
        duration: 0.6,
        ease: 'power3.inOut',
        onUpdate: () => window.scrollTo(0, proxy.y),
        onComplete: () => ScrollTrigger.refresh(),
      })
    }

    const onScroll = () => {
      window.clearTimeout(idle)
      idle = window.setTimeout(settle, 150)
    }

    // Any fresh input hands control straight back to the user.
    const interrupt = () => {
      tween?.kill()
      tween = null
      window.clearTimeout(idle)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchstart', interrupt, { passive: true })
    window.addEventListener('keydown', interrupt)
    window.addEventListener('resize', onScroll)

    return () => {
      window.clearTimeout(idle)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', interrupt)
      window.removeEventListener('touchstart', interrupt)
      window.removeEventListener('keydown', interrupt)
      window.removeEventListener('resize', onScroll)
      tween?.kill()
    }
  }, [ids, enabled])
}