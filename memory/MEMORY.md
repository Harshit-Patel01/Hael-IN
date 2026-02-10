# Memory - Portfolio Project

## Git Workflow
**IMPORTANT**: Always commit changes locally after each significant change:
1. Make the code changes
2. Test that they work
3. `git add <files>`
4. `git commit -m "descriptive message"`
5. Keep commits focused and atomic

## Color Theme
Current color palette:
- **Primary**: #afc0ef (soft blue/lavender) - main accent color
- **Primary foreground**: #201d1b (very dark) - background color
- **Secondary**: #3f3b39 (dark gray) - secondary accent
- **Secondary foreground**: #eaeced (light gray) - text color

CSS Variables:
```css
--primary: #afc0ef
--primary-light: #c7d5f5
--cream: #eaeced
--brown-dark: #3f3b39
--bg-dark: #201d1b
```

## Current Project State (Astro Migration Complete)
- **Framework**: Migrated from React + Vite to Astro with React integration
- **Main entry**: src/pages/index.astro (file-based routing)
- **Components**: All components refactored to work standalone without App.tsx props
- **Hydration strategy**:
  - client:load: Loader, Cursor, Header, Hero, ThemeToggle (need immediate interactivity)
  - client:visible: Skills, Experience, Work, Stats, Contact, Footer (lazy-loaded)
- **State management**: Client-side script in index.astro handles scroll tracking, section indicators
- **Loader**: Dispatches 'loader-complete' custom event instead of callback
- **Hero**: Listens for loader event, manipulates DOM directly for state changes
- **Header**: Uses internal ScrollTrigger for active section detection

## Sections Order
1. **Home/Hero** (#home) - Landing with block reveal animations
2. **About** (#about) - Within Hero scroll section
3. **Skills** (#skills) - Tech stack with categories and skill bars
4. **Experience** (#experience) - Timeline with work/projects/education
5. **Work** (#work) - Project showcase
6. **Stats** (#stats) - GitHub activity and social links
7. **Contact** (#contact) - Contact information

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
7. **Animation Polish** (Current):
   - Removed "blackout" effect (brightness filter) from stacking animations.
   - Smoothed Header logo entrance (2s duration, power4.inOut).
   - Removed duplicate grid icons from Header.
   - Fixed syntax error in Experience section.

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
