import { useCallback, useRef, type MouseEventHandler, type RefObject } from 'react'
import { gsap, PORTFOLIO_EASE, ScrollTrigger, useGSAP } from '../gsap/portfolio'

const REVEAL_TARGETS = '.capability h2, .study h2, .projects__intro h2, .project h3, .contact-field h2, .project-media__image'
const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'])

export type PortfolioNavigation = {
  navigateTo: (id: string, immediate?: boolean) => void
  cancelNavigation: () => void
  onAnchorClick: MouseEventHandler<HTMLElement>
}

type Reveal = {
  element: HTMLElement
  trigger?: ScrollTrigger
  tween?: gsap.core.Tween
}

export function isUnmodifiedClick(event: {
  defaultPrevented: boolean
  button: number
  metaKey: boolean
  ctrlKey: boolean
  shiftKey: boolean
  altKey: boolean
}) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

export function isScrollIntent(event: KeyboardEvent) {
  if (event.defaultPrevented || !SCROLL_KEYS.has(event.key)) return false
  const target = event.target
  return !(target instanceof HTMLElement && (
    target.isContentEditable || target.closest('input, textarea, select, [role="textbox"]')
  ))
}

function fragmentId(hash: string) {
  try {
    return decodeURIComponent(hash.replace(/^#/, ''))
  } catch {
    return ''
  }
}

/**
 * Native window scrolling has one owner. Explicit routes settle entrances;
 * ordinary scrolling can introduce unseen surfaces without hiding future content.
 * The footer wordmark and the hero's inner word spans remain separate owners.
 */
export function usePortfolioMotion(root: RefObject<HTMLElement | null>): PortfolioNavigation {
  const controller = useRef<Pick<PortfolioNavigation, 'navigateTo' | 'cancelNavigation'> | null>(null)

  useGSAP((_context, contextSafe) => {
    const host = root.current
    if (!host || !contextSafe) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const header = document.querySelector<HTMLElement>('.site-header')
    const title = host.querySelector<HTMLElement>('.opening__title-surface')
    const progress = host.querySelector<HTMLElement>('.scroll-progress')
    const documentStyle = document.documentElement.style
    const oldOffset = documentStyle.getPropertyValue('--anchor-offset')
    const oldOffsetPriority = documentStyle.getPropertyPriority('--anchor-offset')
    const reveals = new Map<HTMLElement, Reveal>()
    const seen = new WeakSet<HTMLElement>()
    const focusCleanups = new Set<() => void>()
    let disposed = false
    let navigating = false
    let restoring = true
    let refreshing = false
    let routeVersion = 0
    let travel: gsap.core.Tween | undefined
    let routeTarget: HTMLElement | undefined
    let routeTargetY = 0
    let lastTravelY = window.scrollY
    let scrollFrame = 0
    let layoutFrame = 0
    let restoreFrame = 0
    const pageNavigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    // A fresh SPA document may create its fragment target after the browser's
    // first lookup. Reload/back-forward positions still belong to the browser.
    let initialFragment = !pageNavigation || pageNavigation.type === 'navigate'
      ? fragmentId(window.location.hash)
      : ''

    // These initial sets are context-recorded; quick setters never write an
    // inherited root variable or compete with the opening's inner words.
    if (title) {
      gsap.set(title, { y: 0 })
      if (preference.matches) gsap.set(title, { clearProps: 'transform' })
    }
    if (progress) gsap.set(progress, { scaleX: 0 })
    const setHeroY = title ? gsap.quickSetter(title, 'y', 'px') : undefined
    const setProgress = progress ? gsap.quickSetter(progress, 'scaleX') : undefined

    const measureOffset = () => {
      const offset = header ? header.getBoundingClientRect().height + 12 : window.innerWidth <= 700 ? 80 : 96
      documentStyle.setProperty('--anchor-offset', `${offset}px`)
      return offset
    }
    const targetPosition = (target: HTMLElement, offset = measureOffset()) => (
      gsap.utils.clamp(0, Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
        target.getBoundingClientRect().top + window.scrollY - offset)
    )

    const updateScroll = () => {
      if (disposed) return
      const distance = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setProgress?.(preference.matches ? 0 : gsap.utils.clamp(0, 1, window.scrollY / distance))
      if (!preference.matches) setHeroY?.(gsap.utils.clamp(0, 1, window.scrollY / window.innerHeight) * 44)
    }
    const requestUpdate = () => {
      if (!disposed && !scrollFrame) {
        scrollFrame = window.requestAnimationFrame(() => {
          scrollFrame = 0
          updateScroll()
        })
      }
    }

    const settle = (reveal: Reveal) => {
      seen.add(reveal.element)
      reveal.trigger?.kill()
      reveal.trigger = undefined
      const tween = reveal.tween
      reveal.tween = undefined
      // Completing also clears just this entrance's temporary inline styles.
      tween?.progress(1).kill()
    }
    const finishActive = () => {
      reveals.forEach((reveal) => { if (reveal.tween) settle(reveal) })
    }
    const settleRange = (from: number, to = from) => {
      const top = Math.min(from, to)
      const bottom = Math.max(from, to) + window.innerHeight
      // Read first, then settle: no read/write layout loop during travel.
      const crossed = [...reveals.values()].filter(({ element }) => {
        if (!element.isConnected || !element.getClientRects().length) return false
        const rect = element.getBoundingClientRect()
        return rect.bottom + window.scrollY >= top && rect.top + window.scrollY <= bottom
      })
      crossed.forEach(settle)
    }

    const enter = contextSafe((reveal: Reveal) => {
      if (disposed || !reveal.element.isConnected || seen.has(reveal.element)) return
      if (preference.matches || navigating || restoring || refreshing) {
        settle(reveal)
        return
      }
      seen.add(reveal.element)
      reveal.tween = gsap.fromTo(reveal.element, { y: 18, opacity: 0.9 }, {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: PORTFOLIO_EASE,
        clearProps: 'transform,opacity',
        onComplete: () => { reveal.tween = undefined },
      })
    })

    const registerReveals = contextSafe(() => {
      reveals.forEach((reveal, element) => {
        if (!host.contains(element)) {
          reveal.trigger?.kill()
          reveal.tween?.kill()
          reveals.delete(element)
        }
      })
      host.querySelectorAll<HTMLElement>(REVEAL_TARGETS).forEach((element) => {
        // Never take ownership of the footer interaction or its arrival surface.
        if (element.closest('.closing-word')) return
        let reveal = reveals.get(element)
        if (!reveal) {
          reveal = { element }
          reveals.set(element, reveal)
        }
        if (seen.has(element) || reveal.trigger || !element.getClientRects().length) return
        if (element.getBoundingClientRect().top < window.innerHeight) {
          // Already painted (including above a deep-link landing): stay still.
          settle(reveal)
          return
        }
        if (preference.matches) return
        const record = reveal
        record.trigger = ScrollTrigger.create({
          trigger: element,
          start: 'top 96%',
          once: true,
          onEnter: () => enter(record),
        })
        if (seen.has(element)) {
          record.trigger.kill()
          record.trigger = undefined
        }
      })
    })

    const refreshLayout = contextSafe(() => {
      window.cancelAnimationFrame(layoutFrame)
      layoutFrame = 0
      if (disposed) return
      refreshing = true
      const offset = measureOffset()
      if (initialFragment && document.fonts.status !== 'loading') {
        const target = document.getElementById(initialFragment)
        initialFragment = ''
        if (target && host.contains(target)) {
          finishActive()
          gsap.set(window, { scrollTo: { y: targetPosition(target, offset), autoKill: true } })
        }
      }
      settleRange(window.scrollY)
      registerReveals()
      ScrollTrigger.refresh()
      refreshing = false
      updateScroll()
      // Fonts, responsive layout or a newly opened disclosure can move a
      // destination mid-trip. Retarget only when its geometry really changed.
      if (navigating && travel && routeTarget?.isConnected
        && Math.abs(targetPosition(routeTarget, offset) - routeTargetY) > 2) {
        navigateTo(routeTarget.id)
      }
    })
    const requestRefresh = () => {
      if (!disposed && !layoutFrame) layoutFrame = window.requestAnimationFrame(refreshLayout)
    }

    const cancelNavigation = () => {
      ++routeVersion
      routeTarget = undefined
      if (!navigating && !travel) return
      const interrupted = travel
      travel = undefined
      interrupted?.kill()
      finishActive()
      settleRange(lastTravelY, window.scrollY)
      navigating = false
      requestUpdate()
    }
    const interruptNavigation = () => {
      initialFragment = ''
      cancelNavigation()
    }

    const focusDestination = (target: HTMLElement, immediate: boolean) => {
      const label = target.getAttribute('aria-labelledby')?.split(/\s+/)[0]
      const labelledHeading = label ? document.getElementById(label) : null
      const focusTarget = immediate ? target : labelledHeading ?? target.querySelector<HTMLElement>('h1, h2, h3') ?? target
      if (!focusTarget.hasAttribute('tabindex') && focusTarget.tabIndex < 0) {
        focusTarget.setAttribute('tabindex', '-1')
        const restoreTabIndex = () => {
          if (focusTarget.getAttribute('tabindex') === '-1') focusTarget.removeAttribute('tabindex')
          focusTarget.removeEventListener('blur', restoreTabIndex)
          focusCleanups.delete(restoreTabIndex)
        }
        focusCleanups.add(restoreTabIndex)
        focusTarget.addEventListener('blur', restoreTabIndex, { once: true })
      }
      focusTarget.focus({ preventScroll: true })
    }

    const navigateTo = contextSafe((id: string, immediate = false) => {
      const target = document.getElementById(id)
      if (disposed || !target || !host.contains(target) || document.querySelector('dialog[open]')) return
      interruptNavigation()
      finishActive()
      const version = ++routeVersion
      const offset = measureOffset()
      const targetY = targetPosition(target, offset)
      const distance = Math.abs(targetY - window.scrollY)
      const url = new URL(window.location.href)
      url.hash = id
      if (fragmentId(window.location.hash) !== id) window.history.pushState(window.history.state, '', url)
      navigating = true
      routeTarget = target
      routeTargetY = targetY
      lastTravelY = window.scrollY
      // Prepare only the landing viewport, not an entire #work/#skills wrapper.
      settleRange(targetY)
      settleRange(lastTravelY)

      const complete = () => {
        if (disposed || version !== routeVersion || !navigating) return
        if (target.isConnected && Math.abs(targetPosition(target) - window.scrollY) > 2) {
          navigateTo(id, immediate)
          return
        }
        settleRange(lastTravelY, window.scrollY)
        travel = undefined
        routeTarget = undefined
        navigating = false
        updateScroll()
        if (target.isConnected) focusDestination(target, immediate)
      }
      if (immediate || preference.matches || distance <= 2) {
        gsap.set(window, { scrollTo: { y: targetY, autoKill: true } })
        complete()
        return
      }
      travel = gsap.to(window, {
        paused: true,
        duration: gsap.utils.clamp(0.45, 1.05, 0.35 + distance / 6000),
        ease: 'power2.inOut',
        // targetY already includes the measured offset exactly once.
        scrollTo: { y: targetY, autoKill: true, onAutoKill: cancelNavigation },
        onUpdate: () => {
          if (disposed || version !== routeVersion) return
          settleRange(lastTravelY, window.scrollY)
          lastTravelY = window.scrollY
          updateScroll()
        },
        onComplete: complete,
      })
      travel.play()
    })

    // Browser-owned fragment/history restoration is never turned into a route.
    const settleRestoration = () => {
      cancelNavigation()
      finishActive()
      restoring = true
      settleRange(window.scrollY)
      window.cancelAnimationFrame(restoreFrame)
      restoreFrame = window.requestAnimationFrame(() => {
        if (disposed) return
        settleRange(window.scrollY)
        restoreFrame = window.requestAnimationFrame(() => {
          if (disposed) return
          settleRange(window.scrollY)
          restoring = false
          updateScroll()
        })
      })
    }
    const onKey = (event: KeyboardEvent) => {
      if (!event.defaultPrevented) initialFragment = ''
      if (isScrollIntent(event)) interruptNavigation()
    }
    const onHistory = () => {
      initialFragment = ''
      settleRestoration()
    }
    const onPageShow = (event: PageTransitionEvent) => {
      // A first load finishing must not cancel an already usable navigation.
      if (event.persisted) initialFragment = ''
      if (event.persisted || !navigating) settleRestoration()
    }
    const configurePreference = contextSafe(() => {
      cancelNavigation()
      finishActive()
      if (preference.matches && title) gsap.set(title, { clearProps: 'transform' })
      reveals.forEach((reveal) => {
        reveal.trigger?.kill()
        reveal.trigger = undefined
      })
      refreshLayout()
    })

    controller.current = { navigateTo, cancelNavigation: interruptNavigation }
    measureOffset()
    registerReveals()
    updateScroll()
    settleRestoration()

    const resizeObserver = new ResizeObserver(requestRefresh)
    resizeObserver.observe(host)
    if (header) resizeObserver.observe(header)
    // Skepped swaps its media node; disclosure images are initially unrendered.
    const mutationObserver = new MutationObserver(requestRefresh)
    mutationObserver.observe(host, { childList: true, subtree: true })
    host.addEventListener('toggle', requestRefresh, true)
    host.addEventListener('load', requestRefresh, true)
    host.addEventListener('error', requestRefresh, true)
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestRefresh)
    window.addEventListener('wheel', interruptNavigation, { passive: true })
    window.addEventListener('touchstart', interruptNavigation, { passive: true })
    window.addEventListener('pointerdown', interruptNavigation, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', onHistory)
    window.addEventListener('hashchange', onHistory)
    window.addEventListener('pageshow', onPageShow)
    window.addEventListener('pagehide', interruptNavigation)
    preference.addEventListener('change', configurePreference)
    void document.fonts.ready.then(() => { if (!disposed) requestRefresh() })

    return () => {
      disposed = true
      ++routeVersion
      controller.current = null
      travel?.kill()
      resizeObserver.disconnect()
      mutationObserver.disconnect()
      window.cancelAnimationFrame(scrollFrame)
      window.cancelAnimationFrame(layoutFrame)
      window.cancelAnimationFrame(restoreFrame)
      host.removeEventListener('toggle', requestRefresh, true)
      host.removeEventListener('load', requestRefresh, true)
      host.removeEventListener('error', requestRefresh, true)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestRefresh)
      window.removeEventListener('wheel', interruptNavigation)
      window.removeEventListener('touchstart', interruptNavigation)
      window.removeEventListener('pointerdown', interruptNavigation)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', onHistory)
      window.removeEventListener('hashchange', onHistory)
      window.removeEventListener('pageshow', onPageShow)
      window.removeEventListener('pagehide', interruptNavigation)
      preference.removeEventListener('change', configurePreference)
      focusCleanups.forEach((cleanup) => cleanup())
      documentStyle.removeProperty('--anchor-offset')
      if (oldOffset) documentStyle.setProperty('--anchor-offset', oldOffset, oldOffsetPriority)
    }
  }, { scope: root })

  const navigateTo = useCallback((id: string, immediate = false) => controller.current?.navigateTo(id, immediate), [])
  const cancelNavigation = useCallback(() => controller.current?.cancelNavigation(), [])
  const onAnchorClick = useCallback<MouseEventHandler<HTMLElement>>((event) => {
    if (!controller.current || !isUnmodifiedClick(event) || !(event.target instanceof Element)) return
    const anchor = event.target.closest<HTMLAnchorElement>('a[href]')
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return
    const url = new URL(anchor.href, window.location.href)
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search) return
    const id = fragmentId(url.hash)
    const target = id ? document.getElementById(id) : null
    if (!target || !root.current?.contains(target)) return
    event.preventDefault()
    controller.current.navigateTo(id, anchor.classList.contains('skip-link'))
  }, [root])

  return { navigateTo, cancelNavigation, onAnchorClick }
}
