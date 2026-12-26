import { useLayoutEffect, type RefObject } from 'react'

/**
 * Edge-to-edge type fitting.
 *
 * The masthead and the closing wordmark must bleed to their container's
 * edges. Two approaches look reasonable and both fail here:
 *
 *  - `transform: scale(calc(1 / var(--fill)))` — CSS will not divide by an
 *    unregistered custom property. It silently resolves to
 *    `transform: none`: the maths is right, the type never grows.
 *  - fitting a `transform: scale()` from getBoundingClientRect — the rect
 *    includes the transform you are about to set, so each pass feeds its
 *    own output back in and oscillates.
 *
 * So we fit the FONT-SIZE, not a transform. Nothing is transformed, which
 * makes the rendered width a clean linear function of font-size: measure
 * once at a known size, divide out, solve. Everything then reflows
 * naturally — no transform to clip, no trailing letter-space to
 * compensate, and SplitText re-wraps its lines for free.
 *
 * Call this from SplitText's `onSplit` rather than on a timer: that is the
 * one moment the DOM is guaranteed final.
 */
export function fitTextToWidth(
  host: HTMLElement | null,
  selector = '.masthead__word',
  maxPx = 460,
  /** Cap as a fraction of viewport height, so the fit can never make a
   *  block taller than the screen it has to live in. */
  maxVh = 1,
) {
  if (!host) return

  // SplitText inserts a mask wrapper that becomes firstElementChild, so the
  // word has to be found by class — not by position.
  const target = host.querySelector<HTMLElement>(selector)
  if (!target) return

  const holder = host.parentElement
  if (!holder) return

  const available = holder.clientWidth
  if (!available) return

  const PROBE_PX = 100
  const prev = target.style.fontSize

  target.style.fontSize = `${PROBE_PX}px`
  const w = target.getBoundingClientRect().width
  if (!w) {
    target.style.fontSize = prev
    return
  }

  // 0.997 leaves a hairline: letter-spacing is appended AFTER the final
  // character too (csswg#1518), so an exact fit overshoots by one gap.
  const perPx = w / PROBE_PX
  const cap = Math.min(maxPx, window.innerHeight * maxVh)
  const next = Math.min((available * 0.997) / perPx, cap)
  if (Number.isFinite(next) && next > 8) {
    target.style.fontSize = `${next}px`
  } else {
    target.style.fontSize = prev
  }
}

/** Re-fit on resize, debounced, so the edge-to-edge fit survives a change. */
export function useEdgeFit(
  ref: RefObject<HTMLElement | null>,
  selector = '.masthead__word',
  maxVh = 1,
  maxPx = 460,
) {
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    let t = 0
    const onResize = () => {
      window.clearTimeout(t)
      t = window.setTimeout(() => fitTextToWidth(host, selector, maxPx, maxVh), 150)
    }

    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(() => fitTextToWidth(host, selector, maxPx, maxVh))
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('resize', onResize)
    }
  }, [ref, selector, maxVh, maxPx])
}
