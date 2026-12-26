# Editorial Flow — implementation and validation

Selected direction: visible section-to-section travel, not a masked jump.
Footer selection: preserve the existing footer, not the proposed refinements.

## Implemented

- One native-window ScrollToPlugin controller for desktop/menu/brand anchors,
  in-content CTAs and immediate skip-link handling.
- Distance-aware 450–1050ms travel with `power2.inOut`; full-screen menu unlocks
  before scrolling. New input or a new route can interrupt/retarget it.
- Measured sticky-header height plus a 12px gap, applied once.
- Destination and crossed headings/media settle before arrival. Ordinary
  unseen surfaces may lift 18px over 550ms; body text is never hidden.
- Browser-owned Back/Forward/reload restoration. A fresh SPA deep link gets
  at most one instant correction after font layout; input cancels that pending
  correction. No animated fresh-load trip or late forced destination.
- A real layout change during travel remeasures/retargets the destination,
  rather than ending at stale coordinates.
- Success-only destination focus, native anchors/modified-click behavior,
  native dialog focus/Escape handling and reduced-motion support.
- Hero asset gate removed. Static readable initial markup; a ready-font
  first-layout entrance seats the two words in 600ms. The real screenshot
  stays static and does not delay the title.
- Scoped GSAP cleanup and direct progress/parallax setters. No legacy
  all-plugin/global-default stack, smooth-scroll wrapper or scroll snapping.

## Changed application files

- `src/gsap/portfolio.ts`
- `src/hooks/usePortfolioMotion.ts`
- `src/components/portfolio/Navigation.tsx`
- `src/components/portfolio/Opening.tsx`
- `src/App.tsx`
- `src/styles/applepiee.css`

SHA-256 comparisons confirm no changes to `FooterWordmark.tsx`, `Contact.tsx`,
`Projects.tsx`, `package.json` or `package-lock.json` during this implementation.
Footer styles and the original toss/arrival were not redesigned.

## Checks passed

- `npm run build`.
- Targeted ESLint on the active App, main, portfolio components, motion hook
  and new GSAP module.
- Strict TypeScript checking of the active `src/App.tsx` import graph.
  Unused legacy components were not rewritten as part of this change.
- Isolated Playwright Chromium at 1440, 1920, 390 and 320px widths; full-screen
  menu also checked at 844×390 landscape.
- Actual navigation/CTA travel: 51–55 distinct intermediate scroll positions
  in the sampled journeys, not an instantaneous fragment jump.
- Menu focus containment/return and interrupted opening/closing.
- Wheel, keyboard and touch cancellation; mid-trip retargeting and menu opening.
- Hash/history restoration, same-hash reselection and dynamic evidence expansion.
- Fresh WebEl/Global Noida/Contact deep links on desktop and mobile, reload
  restoration, and cancellation of pending font-dependent initial correction.
- Live reduced-motion change, instant reduced-motion navigation, image/font
  failure, no horizontal overflow, six projects retained, and existing footer
  click flight/recovery.
- Zero browser page errors in these suites.

## Evidence

Local QA artifacts:

`C:\Users\Harsh\AppData\Local\Temp\opencode\applepiee-editorial-qa\`

- `report.json`: responsive flows and 16 edge scenarios.
- `deep-report.json`: initial links, reload, layout-shift retargeting and input.
- `travel-*.json`: per-frame scroll/heading/lock samples.
- `opening-*.png`, `menu-*.png`, `work-*.png`, `footer-*.png`.

These checks do not establish physical-device performance or cross-browser
coverage. No claim of measured 60fps is made.

Optional new components remain proposals in
[component-opportunities.md](component-opportunities.md). Nothing was committed,
pushed or deployed.
