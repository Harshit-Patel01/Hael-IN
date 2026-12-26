# Applepiee motion choices — Editorial Flow selected

**User selection:** option 1, Editorial Flow. **Footer override:** keep the
existing footer exactly as it is, including its letter toss and arrival.
The footer refinements below are unselected concepts, not implementation scope.

Four specialist agents covered navigation, hero/type, footer, and artwork.
The alternatives remain here as design history; implementation and QA apply
only to the selected direction. See [component-opportunities.md](component-opportunities.md)
for additional components awaiting a separate choice.

**Implemented and validated:** see [editorial-flow-qa.md](editorial-flow-qa.md).
The hero's screenshot stays static; only the two title words receive the
optional first-layout, font-ready entrance.

## Verified diagnosis

| Location | Current behavior | Consequence |
| --- | --- | --- |
| `src/components/portfolio/Navigation.tsx:63–67, 73–78` | Native desktop anchors; menu sets `location.hash`, then calls `scrollIntoView` | Instant reposition, no visible journey |
| `src/hooks/usePortfolioMotion.ts:38–59` | IntersectionObserver starts 820/900ms WAAPI entrances on arrival | Content moves/fades after the jump |
| `src/components/portfolio/Opening.tsx:13–25`; `src/styles/applepiee.css:104–106` | Title visibility waits for fonts and image decoding, up to 3 seconds | Delayed title, including an initial opacity gate under reduced motion |
| `src/components/portfolio/FooterWordmark.tsx:125–140` | Bottom-position checks, without fresh-gesture/navigation gating | A wheel/touch gesture that reaches the bottom can also launch a letter |

## Choose one overall direction

### 1. Editorial flow — recommended

**Click → see the page travel → arrive at already-readable content.**

- Native-window GSAP **ScrollToPlugin**, `power2.inOut`; travel duration:
  `clamp(0.45, 1.05, 0.35 + distance / 6000)` seconds.
- Full-screen menu closes in 260ms, releases its native dialog/body lock,
  then travel starts. Desktop links start immediately.
- Before travel, settle active entrances and prepare the destination.
  During travel, crossed reveal surfaces settle immediately; nothing waits
  to appear after arrival.
- Ordinary manual scrolling may give selected headings/images one 550ms,
  18px lift with opacity `.9 → 1`, using the existing `--enter` curve.
  Body copy never fades, and no section replays on revisit.
- Hero: two existing word spans register onto their baseline over 600ms;
  no per-character splitting, long loader or image dependency.
- Strength: directly fixes the complaint with the smallest architectural change.
- Tradeoff: long journeys visibly pass through several screens.

Plugins: ScrollToPlugin, ScrollTrigger, CustomEase; retain Physics2DPlugin
for the optional footer interaction.

### 2. Scroll-connected — no timed section entrances

**Click → continuous travel; manual scrolling directly controls subtle motion.**

- Native-window ScrollToPlugin travel: 800ms, `power2.inOut`, with the same
  menu-unlock, interruption and destination-preparation contract as option 1.
- Replace timed section entrances with ScrollTrigger lifts:
  `y: 16 → 0`, opacity **always 1**, `start: "top bottom"`,
  `end: "top 82%"`, `scrub: true`, ease `none`. No catch-up delay.
- On desktop, PLATFORM and ENGINEER separate by up to 10px in opposite
  directions over the first 220px of hero scrolling. Replace the old title
  parallax owner rather than layering another transform system.
- Mobile keeps the hero static; screenshots and readable text do not tilt.
- Strength: more ongoing response, without content fading into existence.
- Tradeoff: more continuous motion and trigger bookkeeping than option 1.

Plugins: ScrollToPlugin, ScrollTrigger, CustomEase; same optional footer.
Linear mapping for scrub is not another time-based entrance easing.

### 3. Chapter wipe — cinematic alternative

**Click → cyan cover → destination exposed as the cover lifts.**

- A cyan curtain covers in 140ms; reposition at full cover; lift it in 320ms.
  Use the existing `--enter` curve. Destination content is already settled.
- The menu itself provides the initial cover when navigating from the
  full-screen dialog; do not stack a menu exit and a second delayed reveal.
- Hero stays still; no subsequent section fade/lift on arrival.
- Strength: deliberate chapter changes without a fast long-distance pan.
- Tradeoff: this is a **masked jump, not visible section-to-section travel**.
  Since the latest request specifically asks for travel, prefer 1 or 2.

Plugins: GSAP timeline, ScrollToPlugin at duration 0, CustomEase.
No transformed page wrapper or second smooth-scroll library.

## Shared motion language

Audience: people evaluating the real engineering and client work.
Intent: keep orientation while moving between readable, factual proof.
Mood: confident, precise, warm; calm/sharp with a single playful footer reward.

| Property | Proposed shared rule |
| --- | --- |
| Signature landing curve | Existing `--enter`: `cubic-bezier(0.23, 1, 0.32, 1)`, registered once with CustomEase |
| On-screen travel curve | `power2.inOut`, only for window scrolling |
| Timing scale | 100ms base for brief feedback/marketing beats; retain the current 360/260ms menu timing as an explicit continuity exception |
| Section transition family | Choose exactly one of the three directions above |
| Stagger | Only the two-word first-view hero overlap; no menu-item or paragraph queues |
| Intensity | Section lifts at most 18px, no overshoot; physics is a separate explicit footer action |
| Rest | No autoplay loops, attention pulses or moving text while it is being read |

The initial hero entrance must never re-hide already-painted text. If its
display font is not ready at the first layout phase, keep it readable and
skip that entrance. Initial deep links and history restoration skip it too.

## Recommended option 1 — choreography

Independent events below have their own time zero; they are not one long queue.

| Event / element | Role | Starts | Duration | Motion | Relationship |
| --- | --- | --- | --- | --- | --- |
| First top-of-page view: PLATFORM | Lead | 0ms | 600ms | Up to 28% word-height rise, 10° hinge to neutral, opacity `.75 → 1`; existing landing curve | Static parent, moving word only |
| First view: ENGINEER | Support | 100ms | 500ms | Smaller 22% rise / 8° hinge, opacity `.8 → 1`; same curve | Overlaps; both finish at 600ms |
| First view: real WebEl figure | Static | — | — | None | Proof and caption stay readable, independent of decoding |
| Menu open: full-screen surface | Lead | 0ms | 360ms | One surface entrance using existing curve | Carries static, usable links; no nested stagger |
| Menu selection: full-screen surface | Support | 0ms | 260ms | One exit using existing curve | Scroll follows actual dialog unlock, not a guessed timer |
| Section click: native window | Lead | 0ms desktop / after unlock from menu | 450–1050ms by distance | ScrollToPlugin, `power2.inOut` | Destination and crossed content already settled |
| Ordinary scroll: selected heading or media | Lead | At `"top 96%"` | 550ms, once | 18px rise, opacity `.9 → 1`; existing curve | Not parent plus children; suppressed during explicit navigation |
| Footer interaction | — | — | Unchanged | Existing Physics2D toss, source recovery and wordmark arrival | Excluded from this implementation |

### What does not move

1. Body paragraphs, lists and case-study facts: they must remain readable.
2. Menu links independently of their surface: no second entrance or input delay.
3. Destination content after anchor arrival: no delayed reveal.
4. Screenshot internals: keep real proof intact, not a fake/tilting product screen.

### Feel check

These values need runtime comparison after selection. Record a long desktop
Work/Contact trip and a mobile menu selection; scrub the menu-unlock frame,
the crossed-section frames and the final 200ms of arrival. Check for a single
continuous journey, no blank destination, no last-frame reveal and no footer
toss caused by arrival. Test wheel/touch interruption midway, rapid retargeting,
font/image failure, history restoration, reduced-motion changes and 320px layout.

## Unselected footer concepts — not implementation scope

The user chose to retain the existing footer, not any refinement listed below.

- **Keep/refine ink echo toss (recommended):** retain the recognizable physics
  interaction, but keep the complete white source word visible while an ink
  duplicate flies. At most four clones, no idle demonstrations.
- **Contained nudge:** selected letter rises `0.04em` for 100ms, returns in
  150ms; no detached clone and no wheel/touch overscroll activation.
- **Still wordmark:** remove toy semantics/hint and keep email/social feedback.

Explicit click/tap and native Enter/Space activation are primary for the toy.
If keeping bottom gestures, require a new gesture that **starts at the bottom**;
the burst or swipe that first reaches the footer must not launch anything.
Navigation/menu/history transitions suppress and clear flights. Completion
only releases suppression; it never calls the toss function.

Reduced motion means static typography/media, instant anchor navigation, no
parallax, projectiles or animated curtain. Any remaining menu feedback is
opacity-only, 120ms open / 80ms close, with no delayed links.

## Optional artwork — not part of the default fix

1. Enhance the existing factual WebEl architecture rail with a small SVG
   connector draw: GitHub source → LXD containers → Nginx → Cloudflare Tunnel.
   Keep labels/static fallback; no invented metrics or new product screens.
2. Add restrained annotations outside unchanged real screenshots instead.

Choose at most one, or neither. Existing GSAP/CSS/SVG is sufficient;
DrawSVGPlugin is available if warranted. Do not add an offline MP4 toolchain,
WebGL, generated people or unrelated brand-style reels to fix navigation.

## Implementation boundaries after selection

- One shared navigation controller covers desktop/menu/brand and content CTAs.
  Keep real anchors and modified-click behavior; skip links stay immediate.
- Measure sticky-header height after unlocking; add a 12px gap and apply the
  offset once. Do not combine CSS smooth scrolling and ScrollToPlugin.
- `history.pushState`, not `location.hash`, records an enhanced click without
  a native pre-jump. Back/Forward keeps browser restoration; no second tween.
- ScrollTo uses explicit `autoKill: true`; also cancel on wheel, touchstart,
  scrolling keys, menu opening or history traversal, without preventing native
  input. New selections retarget from current position. Focus only on success.
- Replace the current IntersectionObserver/WAAPI section entrance branch;
  do not run native and GSAP owners on the same properties.
- Use scoped `useGSAP`/context cleanup, explicit listener/observer/timer removal,
  disposed guards for font promises, and local matchMedia preference handling.
  Do not globally kill other sections' ScrollTriggers.
- Keep native wheel/touch scrolling. No Lenis, ScrollSmoother, normalizeScroll,
  section snapping, project pinning or horizontal carousel for this fix.
- Preserve the 1920px layout, Red Hat typography, cyan/ink/red palette, square
  corners, all six projects/URLs, contact details and footer personal notes.
- Build, lint, responsive/accessibility QA and motion recordings follow actual
  implementation. Keep changes uncommitted, do not push/deploy, stop servers.

## Sources

- [Installed skill provenance](animation-skills.md)
- [ScrollToPlugin](https://gsap.com/docs/v3/Plugins/ScrollToPlugin/)
- [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [GSAP React lifecycle](https://gsap.com/resources/React/)
- [Physics2DPlugin](https://gsap.com/docs/v3/Plugins/Physics2DPlugin/)
- [Emil choreography](https://github.com/emilkowalski/skills/blob/82d613b20ae1ef6e8c1951232d8f8edabf784f95/skills/choreograph/SKILL.md)
- [iArt direction](https://github.com/iart-ai/motion-skills/blob/eaa73411fc299ef205c89ada88f0d74f018378d1/skills/motion-art-direction/SKILL.md)
