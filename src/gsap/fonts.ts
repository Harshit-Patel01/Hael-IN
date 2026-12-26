/**
 * Font gate.
 *
 * Split text must never run before the condensed face loads, or the
 * edge-to-edge fit is measured against a fallback and every mask,
 * tracking and ScrollTrigger position is wrong by a visible margin.
 *
 * The preloader is what waits on this — nothing else is gated behind it,
 * because a loader that makes you wait is the failure mode of this aesthetic.
 */
export async function waitForFonts(timeoutMs = 2500): Promise<void> {
  const load = Promise.all([
    document.fonts.load('700 1rem "Archivo"'),
    document.fonts.load('800 1rem "Big Shoulders Display"'),
    document.fonts.load('400 1rem "Space Mono"'),
    document.fonts.load('400 1rem "IBM Plex Mono"'),
  ]).then(() => document.fonts.ready)

  // Never block the page indefinitely on a slow font CDN. The timeout path
  // still marks fonts-ready: a fallback face is a cosmetic degradation,
  // whereas staying hidden is a blank page.
  await Promise.race([load, new Promise((r) => setTimeout(r, timeoutMs))])

  document.documentElement.classList.add('fonts-ready')
}
