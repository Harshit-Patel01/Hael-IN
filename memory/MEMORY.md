# Memory - Portfolio Project

## Git Workflow
**IMPORTANT**: Always commit changes locally after each significant change:
1. Make the code changes
2. Test that they work
3. `git add <files>`
4. `git commit -m "descriptive message"`
5. Keep commits focused and atomic

## Color Theme
Current color palette — **"Violet Noir"**:
- **Primary (dark)**: #a78bfa (Soft Violet)
- **Primary (light)**: #7c3aed (Vivid Violet)
- **Text dark mode**: #e4e4e7 (Zinc 200 cool silver)
- **Text light mode**: #18181b (Zinc 900)
- **Muted**: #71717a (Zinc 500)
- **Bg dark**: #09090b (Zinc 950)
- **Bg light**: #fafafa (Zinc 50)

CSS Variables:
```css
/* Dark */
--primary: #a78bfa
--primary-light: #c4b5fd
--cream: #e4e4e7
--brown-dark: #71717a
--bg-dark: #09090b

/* Light */
--primary: #7c3aed
--primary-light: #8b5cf6
--cream: #18181b
--bg-dark: #fafafa
```

## Current Project State (React + Vite)
- **Framework**: React + Vite (Migrated back from Astro)
- **Main entry**: src/main.tsx -> src/App.tsx
- **Routing**: Single Page Application with scroll-based navigation
- **Components**: Functional React components with internal GSAP animations
- **Styling**: CSS Modules / Global CSS with CSS variables for themes
- **Loader**: Custom Loader component with onComplete callback

## Sections Order & Stacking (Z-Index)
All sections use `position: sticky; top: 0` for the stacking card effect.
1. **Home/Hero** (#home) - z-index: 1 (Fixed content, relative scroll container)
2. **Skills** (#skills) - z-index: 10 (Horizontal scroll track)
3. **Experience** (#experience) - z-index: 20 (Vertical timeline)
4. **Work** (#work) - z-index: 30 (Project grid)
5. **Stats** (#stats) - z-index: 40 (GitHub stats)
6. **Contact** (#contact) - z-index: 50 (Contact info & Footer)
7. **Header** - z-index: 10000 (Fixed on top)

## UI Enhancements
- **Scroll Progress Bar**: Top indicator showing page scroll progress
- **Theme Toggle**: Dark/light mode switcher with GSAP transitions
- **Back to Top**: Animated button appearing on scroll
- **Section Indicators**: Right-side dots showing current section

## Block Reveal Animations
- FORGE: left to right (xPercent: -100)
- PROBE: right to left (xPercent: 100)
- MESH: top to bottom (yPercent: -100)

## Recent Changes
1. **Astro Migration** (commit 8717355): Full migration to Astro framework
2. **Navigation Fix** (commit d722c97): Added #home and #about IDs, removed right-side decorative elements
3. **UI Enhancements** (commit e6f7806): Scroll progress, theme toggle, back to top
4. **New Sections** (commit bff418b): Experience timeline and Skills/Tech Stack sections
5. **Clickability Fix** (commit 18992d7): Added pointer-events: auto to all interactive elements, fixed Hero height from 300vh to 100vh
6. **Layering Fix** (commit 67663bd): Fixed cursor rendering and section z-index layering issues
7. **Stacking Animation** (Current): Implemented sticky stacking card effect across all sections (Hero -> Skills -> Experience -> Work -> Stats -> Contact -> Footer) with scale/dim effects.
8. **Skills Redesign** (Current): Converted Skills section from progress bars to a grid of category cards with tags.
9. **Hero Cleanup** (Current): Fixed issue where Hero text ("FORGE/PROBE/MESH") remained visible over other sections.
10. **Visual Polish** (Current):
    - **Distinct Section Colors**: Assigned unique background shades to each section for better separation.
    - **Removed Dimming**: Removed the `brightness(0.5)` filter from the stacking animation to prevent "blacking out".
    - **Header Animation**: Added an initial entrance animation where the Logo starts center-screen and moves to position.
    - **Theme Toggle**: Moved inside the Header to prevent overlapping content.
11. **Responsive & Stacking Fixes** (Current):
    - Replaced GSAP pinning with CSS `position: sticky` for robust stacking.
    - Added z-index hierarchy (Header: 10000).
    - Reduced scroll distance for Skills section.
    - Implemented 3D scroll effect for Work section.
    - Improved Header mobile responsiveness and active state detection.
12. **Content & Layout Updates** (Current):
    - **Footer Integration**: Removed standalone footer; integrated branding, copyright, and social links directly into the `Contact` section to ensure a single, clean 100vh view.
    - **Bio Section**: Added a new "Intro/Bio" block ("Hello, I am Harshit Patel...") to the About/Hero section. It animates in alongside the existing "FORGE/PROBE/MESH" words without disrupting their flow.
    - **Skills Update**: Refined the skills list (added Supabase, Express, Firebase, Azure).
    13. **Stats Scroll Fix** (Current): Increased `Stats` section height to `300vh` and added sticky positioning to allow sufficient scroll time for animations.
    14. **Asset Fixes** (Current): Moved assets to `public/` and corrected paths to root-relative to fix build warnings and 404s.

## Performance Optimizations
- Astro's partial hydration reduces JavaScript bundle size
- Islands architecture loads only necessary JavaScript
- client:visible directive defers non-critical component loading
- Static HTML generation for non-interactive content

## Architecture Notes
- Main page: src/pages/index.astro
- All React components in src/components/*.tsx
- Components are self-contained with internal state/refs
- GSAP animations preserved across all components
- Scroll locking during loading via body overflow: hidden
- Navigation works via anchor links with smooth scroll
- Theme toggle persists preference in localStorage
