# Kishore Narayanan S R — Automotive R&D & Edge AI Portfolio

Portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion (`LazyMotion`), and Lenis.

## Features

- **Scroll-Traveling Flying Car (`components/ScrollCarTrack.tsx`)**: Persistent open-rail aerial slipstream across mobile, tablet, and desktop viewports with a futuristic hover-coupe that banks and flies down the page as you scroll.
- **Full-Site Animated Background (`components/AmbientBackground.tsx`)**: Drifting studio light orbs paired with a Canvas 2D aerodynamic streamline and telemetry particle backdrop across mobile and desktop (auto-disabled under `prefers-reduced-motion`).
- **Bespoke Dark Automotive Imagery**: Custom studio hero car backdrop (`public/images/hero-car-super.jpg`) and wind-tunnel flow backdrop (`public/images/track-flow-bg.jpg`), optimized via `next/image`.
- **Single Source of Truth (`data/content.ts`)**: All profile copy, education, 5 certifications, 2 internships (RNTBCI & Renault Group Chennai Plant), 4 projects (`CANVAS`, `AutoCare IoT`, `ARMS`, `AutoLink V2V`), and 6 skill domains live in one typed file.

## Local Development

```bash
npm install
npm run dev
```

Build and run production server:

```bash
npm run build
npm run start
```
