# ASHFALL — Signal Site

An original, fictional AAA-style game announcement site. Every asset (skylines,
sigils, waveforms, particle field) is generated in code — no stock footage,
no borrowed logos or layouts.

**The story premise (for flavor/copy only):** ASHFALL is a fictional
open-world crime drama set in a sun-scorched city that survives on one last
broadcast tower. Four factions compete for control of the signal.

## Stack

- React 18 + Vite
- Tailwind CSS (custom `void` / `bone` / `ember` design tokens)
- GSAP + ScrollTrigger (scroll-driven animation, horizontal scroll-jack, tilt cards)
- Lenis (smooth scrolling, synced to the GSAP ticker)
- Framer Motion available for micro-interactions
- Three.js + React Three Fiber + @react-three/postprocessing (closing ember-particle scene with bloom)

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding real footage

The hero section and the horizontal "Field Captures" showcase both ship with
generative canvas placeholders (embers, waveform scanlines) so the site looks
finished with zero external assets. To swap in real video:

- Hero loop → `public/videos/hero-loop.mp4` (see `public/videos/README.txt`)
- Capture panels → swap `<CaptureWaveform />` in `src/components/ShowcaseHorizontal.jsx`
  for a `<video>` element pointing at your own clips.

## Accessibility & performance notes

- Respects `prefers-reduced-motion`: disables the custom cursor, camera drift,
  parallax, horizontal scroll-jacking, and ambient particle motion, replacing
  the horizontal showcase with a static responsive grid.
- Custom cursor is only enabled for fine-pointer (mouse) devices; touch
  devices get the native cursor/tap targets.
- Visible focus rings on all interactive elements (`:focus-visible`).
- Skip-to-content link for keyboard and screen-reader users.
- Loading screen exposes `role="status"` + `aria-live="polite"` with the
  live percentage read out.
- The R3F closing scene lazy-loads and only mounts once scrolled near
  viewport (`IntersectionObserver`), keeping initial JS payload light.
- `dpr` is capped at 1.6–2x in the Canvas to protect frame rate on high-DPI
  displays; bloom/vignette post-processing is skipped entirely under
  reduced motion.

## Deploying to Netlify

1. Push this project to a Git repository.
2. In Netlify: **New site from Git** → select the repo.
3. Build command: `npm run build` — Publish directory: `dist`
   (already configured in `netlify.toml`, including SPA redirects and
   long-cache headers for hashed assets).
4. Deploy.

Or drag-and-drop deploy: run `npm run build` locally, then drag the
generated `dist/` folder onto Netlify's "Deploys" page.

## Project structure

```
src/
  components/     UI sections (Hero, WorldSection, FactionsSection, ...)
  three/          React Three Fiber scene + particle field
  hooks/          useReducedMotion, usePointerType
  lib/            Lenis singleton wired to the GSAP ticker
```

## Original-content note

All copy, faction names, district names, sigils, and the ASHFALL title are
original creations for this concept and are not affiliated with, based on,
or copying any existing game, studio, or franchise.
