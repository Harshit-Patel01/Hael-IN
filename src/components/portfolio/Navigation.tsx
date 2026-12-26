import { useEffect, useRef, useState } from 'react'
import { isScrollIntent, isUnmodifiedClick, type PortfolioNavigation } from '../../hooks/usePortfolioMotion'

type MenuPhase = 'closed' | 'opening' | 'open' | 'closing'

const LINKS = [
  { id: 'home', name: 'Overview' },
  { id: 'skills', name: 'Capabilities' },
  { id: 'experience', name: 'Timeline' },
  { id: 'work', name: 'Work' },
  { id: 'contact', name: 'Contact' },
]

export default function Navigation({ navigation }: { navigation: PortfolioNavigation }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const phaseRef = useRef<MenuPhase>('closed')
  const closeFallback = useRef<number | undefined>(undefined)
  const afterClose = useRef<(() => void) | undefined>(undefined)
  const [phase, setPhase] = useState<MenuPhase>('closed')

  useEffect(() => {
    const element = dialog.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const clearQueuedRoute = () => { afterClose.current = undefined }
    const onKey = (event: KeyboardEvent) => {
      if (isScrollIntent(event)) clearQueuedRoute()
    }
    const onHistory = () => {
      clearQueuedRoute()
      window.clearTimeout(closeFallback.current)
      // Release the modal lock before the browser restores its own position.
      element?.close()
      phaseRef.current = 'closed'
      setPhase('closed')
    }
    // Input/history can cancel a menu selection during its CSS exit, before a
    // scroll tween exists. Never swallow the user's native input.
    window.addEventListener('wheel', clearQueuedRoute, { passive: true })
    window.addEventListener('touchstart', clearQueuedRoute, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', onHistory)
    window.addEventListener('hashchange', onHistory)
    window.addEventListener('pagehide', onHistory)
    preference.addEventListener('change', clearQueuedRoute)
    return () => {
      window.clearTimeout(closeFallback.current)
      clearQueuedRoute()
      element?.close()
      window.removeEventListener('wheel', clearQueuedRoute)
      window.removeEventListener('touchstart', clearQueuedRoute)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', onHistory)
      window.removeEventListener('hashchange', onHistory)
      window.removeEventListener('pagehide', onHistory)
      preference.removeEventListener('change', clearQueuedRoute)
    }
  }, [])

  const changePhase = (next: MenuPhase) => {
    phaseRef.current = next
    setPhase(next)
  }

  const finishClose = () => {
    if (phaseRef.current !== 'closing') return
    window.clearTimeout(closeFallback.current)
    changePhase('closed')
    dialog.current?.close()
    trigger.current?.focus({ preventScroll: true })
    const next = afterClose.current
    afterClose.current = undefined
    next?.()
  }

  const close = (next?: () => void) => {
    if (phaseRef.current === 'closed') {
      next?.()
      return
    }
    if (phaseRef.current === 'closing') {
      // A second choice retargets; Escape/Close cancels the queued route.
      afterClose.current = next
      return
    }
    const element = dialog.current
    if (element) {
      const style = getComputedStyle(element)
      element.style.setProperty('--menu-exit-opacity', style.opacity)
      element.style.setProperty('--menu-exit-transform', style.transform)
      element.style.setProperty('--menu-exit-clip', style.clipPath)
      element.style.setProperty('--backdrop-exit-opacity', getComputedStyle(element, '::backdrop').opacity)
    }
    afterClose.current = next
    changePhase('closing')
    // Keep the native focus trap and backdrop until the exit has finished.
    // The fallback also releases the dialog if animationend is interrupted.
    closeFallback.current = window.setTimeout(finishClose, 360)
  }

  const open = () => {
    if (phaseRef.current !== 'closed') return
    navigation.cancelNavigation()
    dialog.current?.showModal()
    if (dialog.current) dialog.current.scrollTop = 0
    changePhase('opening')
  }

  const go = (id: string) => {
    close(() => navigation.navigateTo(id))
  }

  return (
    <header className="site-header" onClick={navigation.onAnchorClick}>
      <div className="page-width site-header__inner">
        <a className="site-brand" href="#home" aria-label="Applepiee, Harshit Patel. Home">
          <span className="site-brand__name">Applepiee<span aria-hidden="true">.</span></span>
          <span className="site-brand__owner">Harshit Patel</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {LINKS.map(({ id, name }) => <a className="text-link" key={id} href={`#${id}`}>{name}</a>)}
        </nav>
        <button
          ref={trigger}
          className="menu-toggle"
          type="button"
          aria-controls="site-menu"
          aria-expanded={phase !== 'closed'}
          onClick={open}
        >
          Menu <span className="menu-toggle__icon" aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <dialog
        ref={dialog}
        id="site-menu"
        className="site-menu"
        aria-label="Navigation"
        data-state={phase}
        onCancel={(event) => { event.preventDefault(); close() }}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return
          const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)'))
            .filter((control) => control.getClientRects().length > 0)
          const first = controls[0]
          const last = controls[controls.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last?.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first?.focus()
          }
        }}
        onClose={() => {
          if (dialog.current?.open) return
          window.clearTimeout(closeFallback.current)
          afterClose.current = undefined
          changePhase('closed')
        }}
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget) return
          if (phaseRef.current === 'closing') finishClose()
          else if (phaseRef.current === 'opening') changePhase('open')
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return
          const rect = event.currentTarget.getBoundingClientRect()
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close()
        }}
      >
        <div className="site-menu__inner page-width">
          <div className="site-menu__top">
            <span>Applepiee / Harshit Patel</span>
            <button type="button" className="menu-toggle menu-toggle--close" onClick={() => close()}>
              Close <span className="menu-toggle__icon" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
          <nav aria-label="Menu navigation">
            {LINKS.map(({ id, name }) => (
              <a className="text-link" key={id} href={`#${id}`} onClick={(event) => {
                if (!isUnmodifiedClick(event) || !document.getElementById(id)) return
                event.preventDefault()
                go(id)
              }}>
                <span className="site-menu__word">{name}</span><span className="site-menu__arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
          <a className="text-link site-menu__email" href="mailto:Harshit.Patel01@outlook.com">Harshit.Patel01@outlook.com</a>
        </div>
      </dialog>
    </header>
  )
}
