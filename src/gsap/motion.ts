import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { Flip } from 'gsap/Flip'
import { Observer } from 'gsap/Observer'
import { Physics2DPlugin } from 'gsap/Physics2DPlugin'
import { useGSAP } from '@gsap/react'

// All of these ship free in the gsap package since 3.13.
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Flip, Observer, Physics2DPlugin, useGSAP)

/* ------------------------------------------------------------------
   CURVES — the house motion language, registered once.
   poster  = hard arrival, long invisible settle (the default)
   settle  = softer expo, for large travel
   mech    = slight anticipation, mechanical registers
   prod-* = IBM Carbon productive branch, for anything with a UI contract
   ------------------------------------------------------------------ */
CustomEase.create('poster', 'M0,0 C0.16,1 0.3,1 1,1')
CustomEase.create('settle', 'M0,0 C0.22,1 0.36,1 1,1')
CustomEase.create('mech', 'M0,0 C0.7,0 0.2,1 1,1')
CustomEase.create('prod-std', 'M0,0 C0.2,0 0.38,0.9 1,1')
CustomEase.create('prod-exit', 'M0,0 C0.2,0 1,0.9 1,1')

gsap.defaults({ ease: 'poster', duration: 0.7 })

ScrollTrigger.defaults({
  invalidateOnRefresh: true,
  fastScrollEnd: 3000,
})

gsap.ticker.lagSmoothing(500, 33)
gsap.config({ nullTargetWarn: false })

/* ------------------------------------------------------------------
   DURATIONS (s) — Carbon-derived bands, capped by the rule that the
   masthead is the only long event on the page.
   ------------------------------------------------------------------ */
export const D = {
  instant: 0.07, // Carbon fast-01 — button/toggle press
  fade: 0.11, // Carbon fast-02
  micro: 0.15, // Carbon mod-01 — hover, underline, cursor label
  reveal: 0.24, // Carbon mod-02 — section element entrance
  block: 0.4, // Carbon slow-01 — block fill, row flip
  bg: 0.7, // Carbon slow-02 — background shift
  masthead: 1.2, // the single 1200ms event per page
  flap: 0.11, // split-flap single flip
  turn: 0.6, // full-bleed page-turn wipe
} as const

/* ------------------------------------------------------------------
   STAGGER — typeset order always. Vertical→down, horizontal→right,
   grids→row-major. Never random, except the Solari board rattle.
   Cap total added delay ~300ms; beyond item 6 you are charging the
   user for nothing.
   ------------------------------------------------------------------ */
export const S = {
  char: 0.018,
  word: 0.032,
  line: 0.07,
  row: 0.045,
  cap: 6,
} as const

/** Clamp a stagger index so long lists don't accumulate dead time. */
export const staggerIndex = (i: number) => Math.min(i, S.cap)

/* ------------------------------------------------------------------
   SPLIT GRANULARITY
   Kerning loss is only visible when characters change their HORIZONTAL
   relationship. So: on ultra-condensed caps, move lines and words on Y
   or opacity only. `chars` is correct solely for vertical labels.
   ------------------------------------------------------------------ */
export const split = {
  /** Masthead & headings: the poster unit is the line. */
  lines: { type: 'lines,words', mask: 'lines', autoSplit: true, aria: 'auto' },
  /** Body copy: words, opacity-only, so it reads as focus moving. */
  words: { type: 'words', autoSplit: false, aria: 'auto' },
  /** Short mono labels: chars are already a discrete grid. Opacity only. */
  chars: { type: 'chars', smartWrap: true, autoSplit: false, aria: 'auto' },
  /** Vertical labels: chars on a vertical axis, kerning impact is nil. */
  vertical: { type: 'chars', smartWrap: true, autoSplit: false, aria: 'auto' },
} as const

export { gsap, ScrollTrigger, SplitText, CustomEase, Flip, Observer, Physics2DPlugin, useGSAP }
