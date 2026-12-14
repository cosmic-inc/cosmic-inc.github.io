# COSMIC

Official public storefront for **COSMIC** — fast, clean apps built for every screen.

**Live Website:** [https://cosmic-inc.github.io/](https://cosmic-inc.github.io/)  
**GitHub Organization:** [https://github.com/cosmic-inc](https://github.com/cosmic-inc)  
**Repository:** [https://github.com/cosmic-inc/cosmic-inc.github.io](https://github.com/cosmic-inc/cosmic-inc.github.io)

---

## Overview

COSMIC is a focused, obsidian dark-mode web application designed for two purposes:

1. Deliver a flagship 60–120 FPS opening brand experience.
2. Showcase COSMIC applications cleanly so users can inspect release details and download builds directly from GitHub Releases.

---

## Key Features

- **Floating Liquid-Glass Navbar** — Centered pill navigation (`Home`, `Apps`, GitHub link) with Framer Motion `layoutId` spring-physics active indicator.
- **Cinematic Hero Section** — Interactive HTML5 Canvas cosmic starfield (capped `devicePixelRatio <= 2`, pointer/touch parallax, automatic pause when hidden or off-screen), GPU-composited aurora orbs, GSAP masked kinetic typography (`"Cosmic's apps, now yours."`), and a magnetic rotating conic-gradient `"Get Started"` CTA powered by CSS `@property` and Lenis smooth scroll.
- **Data-Driven Apps Showcase** — GSAP ScrollTrigger header reveal, Framer Motion `layoutId` platform filters (`All`, `Mobile`, `Android TV`, `Web`), radial `--x`/`--y` spotlight cards with 3D spring hover tilt, procedural neon SVG icons (with optional `iconUrl` fallback), loading shimmer state, and empty-catalog state.
- **Release Details Modal** — Spring-animated liquid-glass modal displaying full app description, release notes, version, platform, file size, release date, and direct GitHub Release download button.
- **Accessibility & Performance** — Animates GPU-composited properties (`transform`, `opacity`) and respects `prefers-reduced-motion`.

---

## Tech Stack

- **Framework:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS 3 + Custom Vanilla CSS (`@property --angle`, radial spotlights, liquid-glass surfaces)
- **Animation & Scroll:** Framer Motion, GSAP + ScrollTrigger, Lenis Smooth Scroll
- **Icons:** Lucide React + procedural neon SVG glyphs
- **Hosting:** GitHub Pages via GitHub Actions

---

## Catalog Data Schema (`public/data/apps.json`)

The Apps Showcase fetches its catalog at runtime from `CATALOG_URL` in [`src/config.ts`](src/config.ts), which defaults to `./data/apps.json` and can be overridden via the `VITE_CATALOG_URL` environment variable for external Developer Portal updates.

Each entry conforms to the `CosmicApp` interface in [`src/types/app.ts`](src/types/app.ts):

```ts
export interface CosmicApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  version: string;
  platform: 'mobile' | 'tv' | 'web' | 'universal';
  accentColor: string;
  iconType: 'gamepad' | 'layers' | 'terminal' | 'sparkles' | 'rocket' | 'globe';
  iconUrl?: string;
  githubReleaseUrl: string;
  fileSize?: string;
  releaseNotes: string[];
  featured?: boolean;
  updatedAt: string;
}
```

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD workflow
├── public/
│   ├── data/apps.json             # Runtime app catalog
│   └── favicon.svg                # COSMIC mark favicon
├── src/
│   ├── components/
│   │   ├── AppCard.tsx            # Spotlight + 3D tilt app card
│   │   ├── AppDetailModal.tsx     # Spring-animated release details modal
│   │   ├── AppIcon.tsx            # Procedural neon SVG + custom iconUrl fallback
│   │   ├── AppsSection.tsx        # Catalog loader, filters, grid, empty/shimmer states
│   │   ├── Footer.tsx             # Minimal single-row footer
│   │   ├── Hero.tsx               # GSAP + Framer Motion opening sequence
│   │   ├── Navbar.tsx             # Floating liquid-glass pill navbar
│   │   └── StarfieldCanvas.tsx    # DPR-capped interactive HTML5 Canvas starfield
│   ├── types/app.ts               # CosmicApp TypeScript interface
│   ├── utils/appHelpers.ts        # Platform labels & safe hex-to-rgba helper
│   ├── App.tsx                    # Lenis + GSAP ScrollTrigger orchestration
│   ├── config.ts                  # Runtime CATALOG_URL & brand constants
│   ├── index.css                  # Vanilla CSS effects & reduced-motion rules
│   └── main.tsx                   # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts                 # Configured with base: './' for GitHub Pages
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run TypeScript type check
npm run typecheck

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies with `npm ci`, runs `npm run typecheck && npm run build`, and deploys `./dist` to GitHub Pages at [https://cosmic-inc.github.io/](https://cosmic-inc.github.io/).

---

## License

&copy; COSMIC — [github.com/cosmic-inc](https://github.com/cosmic-inc)
