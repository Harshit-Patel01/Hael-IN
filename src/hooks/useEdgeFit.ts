import { useLayoutEffect, type RefObject } from 'react'

/**
 * Edge-to-edge type fitting.
 *
 * Fits FONT-SIZE directly on `host` (e.g. `<h1>` or `.contact__mark`) while
 * measuring the inner `.masthead__word` span, so computed `fontSize` on `<h1>`
 * reflects its true poster scale and the word never overflows its container.
 */
export function fitTextToWidth(
  host: HTMLElement | null,
  selector = '.masthead__word',
  maxPx = 460,
  maxVh = 1,
) {
  if (!host) return

  const target = host.querySelector<HTMLElement>(selector)
  if (!target) return

  const holder = host.parentElement
  if (!holder) return

  const available = holder.clientWidth
  if (!available) return

  const PROBE_PX = 100
  const prevHost = host.style.fontSize
  const prevTarget = target.style.fontSize

  target.style.fontSize = 'inherit'
  host.style.fontSize = `${PROBE_PX}px`
  const w = target.getBoundingClientRect().width
  if (!w) {
    host.style.fontSize = prevHost
    target.style.fontSize = prevTarget
    return
  }

  const perPx = w / PROBE_PX
  const cap = Math.min(maxPx, window.innerHeight * maxVh)
  let next = Math.min((available * 0.96) / perPx, cap)

  if (Number.isFinite(next) && next > 16) {
    host.style.fontSize = `${Math.round(next)}px`
    // Verify rendered width never exceeds available width (e.g. on 390px mobile)
    const rendered = target.getBoundingClientRect().width
    if (rendered > available) {
      next = next * ((available - 2) / rendered)
      host.style.fontSize = `${Math.floor(next)}px`
    }
  } else {
    host.style.fontSize = prevHost
  }
}

/** Re-fit on resize and container size change. */
export function useEdgeFit(
  ref: RefObject<HTMLElement | null>,
  selector = '.masthead__word',
  maxVh = 1,
  maxPx = 460,
) {
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    const run = () => fitTextToWidth(host, selector, maxPx, maxVh)
    run()
    document.fonts?.ready.then(run)

    let t = 0
    const onResize = () => {
      window.clearTimeout(t)
      t = window.setTimeout(run, 100)
    }
    window.addEventListener('resize', onResize)

    const ro =
      typeof ResizeObserver !== 'undefined' && host.parentElement
        ? new ResizeObserver(onResize)
        : null
    if (ro && host.parentElement) ro.observe(host.parentElement)

    return () => {
      window.clearTimeout(t)
      window.removeEventListener('resize', onResize)
      ro?.disconnect()
    }
  }, [ref, selector, maxVh, maxPx])
}
