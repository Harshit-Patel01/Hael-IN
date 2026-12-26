# Additional components — proposals only

The user selected Editorial Flow and requested that the existing footer stay
the same. These are separate, optional additions, not included in that change.
No extra dependency, renderer, backend or component has been installed/built.

## Skills applied

- Emil's `find-animation-opportunities`: frequency, purpose, speed and function.
- `choreograph`: one moving panel, not a parent entrance plus child queue.
- iArt `motion-art-direction`: one coherent visual/motion language.
- Official `gsap-plugins`: use a plugin only when its capability is needed.
- `pick-ui-library`: maintained primitives for genuinely new complex controls;
  do not replace the existing native menu merely to use another library.

Keep the current Red Hat typography, cyan/ink/red palette, square corners,
1920px grid, actual project captures and existing URLs. Reuse
`--enter: cubic-bezier(0.23, 1, 0.32, 1)` rather than adding an easing system.

## Opportunities

| Priority / location | Today | Component and benefit | Purpose / frequency | Motion recipe |
| --- | --- | --- | --- | --- |
| 1. `Projects.tsx`, WebEl | Infrastructure is described in prose plus a real dashboard | **Architecture explorer:** explicit Deploy source / Public access / Local access controls show different routes on a stable diagram and explain each in plain language | Explanation and state indication; occasional exploration | Selection/text update immediately; optional selected connector opacity crossfade, 160ms with the existing curve. No autoplay, moving labels or fake packets. Keyboard/reduced motion: immediate |
| 2. `ProjectMedia.tsx`, WebEl and Global Noida first | Screenshots link directly to the public project | **Evidence dossier:** inspect the original capture, verified scope, stack and source/live links without losing reading position | Spatial consistency; occasional inspection | One panel carries all its contents: 12px travel + opacity, 280ms in / 180ms out; backdrop 160ms in / 120ms out, simultaneously, same curve. Keyboard: immediate; reduced motion: no travel, at most 120ms opacity |
| 3. `Projects.tsx`, Work boundary | Global navigation lists regions but not individual projects | **Contextual work index:** six real titles, current-project indication, direct project jumps | Orientation and state indication; repeated navigation | Static links and immediate `aria-current` changes. Reuse the selected navigation controller, never another scrolling system; no animated counters or sliding marker |

### 1. Architecture explorer — recommended first

Use verified WebEl facts: Go/Next.js on Raspberry Pi/Linux, GitHub deployment,
LXD containers, Nginx, Cloudflare Tunnels and mDNS/`webel.local`. Distinguish
deployment/control flow from incoming public traffic and local discovery;
do not turn all of them into one serial pipeline. Cite the actual repository
beside the explanation. This is an explanatory diagram, not a deployment console.

Build with a small data model and inline SVG; no new runtime dependency.
GSAP DrawSVG is available for a later explicit "show this route" action,
but a 160ms highlight does not require it.

Use real 44px buttons with `aria-pressed`, visible focus and Enter/Space support.
Do not make tiny SVG nodes the only controls. On phones show a vertical route
and the same explanations. Keep static labels and complete explanations if
the optional animated enhancement fails. Main cost: verifying topology/content.

### 2. Evidence dossier — recommended second

Start with WebEl and Global Noida, not six competing overlays. Preserve their
existing direct public-project links. Show actual captures, facts already in
the portfolio, and an explicit link to open the original image. Do not invent
checkout screens, client timings, results, reviews or before/after states.

A labelled native modal can avoid another dependency; the site already uses
`dialog`. It still needs deliberate initial focus, Escape, close-during-open,
focus containment/return, natural mobile internal scrolling and interruption
tests. Alternatively choose Base UI **Dialog**, not a gesture Drawer;
`@base-ui/react` would be a new dependency requiring that decision first.
No GSAP plugin is necessary for a single-panel transition.

### 3. Work index — optional

Keep it within Work; sticky behavior must end before the footer. Desktop can
use a margin rail; mobile should use an in-flow disclosure with the same
links. Share project metadata so titles and URLs cannot drift. Do not move
focus or announce every change during passive scrolling.

The accepted Editorial Flow remains the one route owner, including keyboard
activation; reduced-motion navigation remains instant. The index itself has
no entrance, marker travel, stagger or high-frequency feedback animation.
Only build if it adds enough orientation beyond the updated global menu.

## What stays still

Diagram labels and explanatory text, screenshot pixels, evidence panel
children and the work index. No second child cascade after a panel opens.
The current footer is outside all three proposals.

## Rejected candidates

- **Cmd+K palette:** little benefit for six projects and five page regions;
  introduces hidden shortcut UI without enough content to justify it.
- **Cursor followers, particle backgrounds, endless marquees:** no explanation
  or proof benefit; compete with reading and add device/accessibility cost.
- **Rotating 3D screenshots or a draggable project carousel:** make real
  evidence harder to read and projects harder to compare.
- **Fake terminals, live statistics or AI "online" badges:** require evidence
  and maintenance the current portfolio does not provide.
- **Before/after client results or a checkout walkthrough:** need owner-approved
  real screens, attributable results and contribution details first.

## Verdict / next selection

Build **Architecture explorer → Evidence dossier**, then reassess whether a
Work index is necessary. Prefer depth of proof over more ambient animation.
Inspect rapid route switching and dismiss the dossier halfway through opening
on desktop and touch; motion feel cannot be established from a code recipe.

These fallbacks concern the components' rendered content/enhancement. The
existing Vite React SPA does not thereby become a no-JavaScript site.

## Sources

- [WebEl repository](https://github.com/Harshit-Patel01/WebEl)
- [Opportunity gate](https://aiforui.dev/skills/find-animation-opportunities)
- [Choreography](https://aiforui.dev/skills/choreograph)
- [Motion art direction](https://github.com/iart-ai/motion-skills/tree/master/skills/motion-art-direction)
- [Native dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)
- [Base UI Drawer versus Dialog](https://base-ui.com/react/components/drawer#usage-guidelines)
- [DrawSVG](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/)
