# Plan: Theme Overhaul & Header Animation

## Context
The user wants to revamp the visual theme with distinct "sticky note" background colors for each section in both Light and Dark modes. Additionally, the Header needs a specific scroll-based animation where the Logo and Navigation start clustered in the center and spread apart to the edges as the user scrolls down the Home/Hero section.

## 1. Global Theme Configuration (`src/styles/global.css`)
We will define distinct CSS variables for each section's background color.

### Color Palette Strategy
**Dark Mode (Default)**
- **Text:** `--cream` (#eaeced)
- **Backgrounds:** Deep, rich tones to maintain the "hacker/developer" aesthetic but distinguishable.
  - Hero: `#161616` (Near Black)
  - Skills: `#1c2329` (Deep Slate)
  - Experience: `#242022` (Deep Espresso)
  - Work: `#1f2420` (Deep Forest)
  - Stats: `#241f24` (Deep Aubergine)
  - Contact: `#161616` (Near Black)

**Light Mode (Override)**
- **Text:** `#201d1b` (Dark Brown/Black)
- **Backgrounds:** Pastel "sticky note" tones.
  - Hero: `#ffffff` (White)
  - Skills: `#f0f7ff` (Pale Blue)
  - Experience: `#fff5f5` (Pale Rose)
  - Work: `#f2f9f2` (Pale Mint)
  - Stats: `#f8f5fa` (Pale Lavender)
  - Contact: `#fffbf0` (Pale Cream)

### CSS Variables to Add/Update
- Update `--bg-*` variables in `:root`.
- Add `[data-theme='light']` selector to override:
  - `--bg-*` variables.
  - `--cream` (to dark text).
  - `--primary` (adjust if needed for contrast).
  - `--brown-dark` (adjust for light mode accents).

## 2. Section "Sticky Note" Stacking
To achieve the effect of pages moving over each other like sticky notes:
- Ensure every main section component (`Hero`, `Skills`, `Experience`, `Work`, `Stats`, `Contact`) has:
  - `position: sticky`
  - `top: 0`
  - `min-height: 100vh`
  - `background-color: var(--bg-section-name)`
  - `z-index`: Incrementing order (Hero=1, Skills=2, etc.) or rely on natural DOM order with sticky.

**Files to Modify:**
- `src/styles/Hero.css`
- `src/styles/Skills.css`
- `src/styles/Experience.css`
- `src/styles/Work.css`
- `src/styles/Stats.css`
- `src/styles/Contact.css`

## 3. Header Animation (`src/components/Header.tsx`)
The header needs to transition from a "centered" state to a "spread" state.

**Logic:**
- **Initial State:**
  - Logo: Positioned near center-left (e.g., `left: 40%`).
  - Nav: Positioned near center-right (e.g., `right: 40%`).
  - Container width constraint or flex gap adjustment.
- **Scroll Trigger:**
  - Trigger: `document.body` or `#home` section.
  - Start: `top top`
  - End: `bottom top` (of Hero) or `200px` scroll.
  - Scrub: `true`.
- **Animation:**
  - Logo `x` -> moves to `0` (left align).
  - Nav `x` -> moves to `0` (right align).
  - Alternatively, animate `gap` or `margin` if using Flexbox.
  - **Refined Approach:** Use a GSAP timeline linked to scroll that animates the `margin-left` of the Logo and `margin-right` of the Nav, or simply `x` translation from a computed center offset.

## 4. Execution Steps
1.  **Update Global CSS:** Define new color variables for Dark/Light modes in `src/styles/global.css`.
2.  **Apply Section Styles:** Update each section's CSS file to ensure `position: sticky` and correct background variable usage.
3.  **Refactor Header:** Modify `src/components/Header.tsx` to implement the GSAP ScrollTrigger animation for the "center-to-spread" effect.
4.  **Verify:** Check distinct colors in both modes and smooth header animation.
