# Aliganj Greens — Part 1: Design System, Navigation & Top Sections

Part 1 of the **Aliganj Greens** residential plot landing page (Aliganj, Lucknow).

## Included in Part 1
- Project setup: React 19 + Vite 6 + TypeScript + Tailwind CSS v4
- Design tokens, editorial typography (`Cormorant Garamond` + `Plus Jakarta Sans`), SEO/Open Graph meta, and SVG favicon (`index.html`, `src/index.css`, `public/favicon.svg`)
- Centralized placeholder project data (`src/data/projectData.ts`)
- Reusable editorial section heading (`src/components/SectionHeading.tsx`)
- Sticky responsive Navbar with accessible mobile drawer (`src/components/Navbar.tsx`)
- Full-bleed Hero section tuned to fit cleanly above the fold (`src/components/Hero.tsx`)
- Project Introduction section (`src/components/ProjectIntro.tsx`)
- Local optimized hero & intro images (`public/images/`)

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run typecheck
npm run build
```

*Upcoming parts (Part 2: Highlights, Location, Gallery, FAQ, Footer & mobile polish; Part 3: Enquiry Form, validation, UTM/`fbclid` tracking, serverless API & tests) will follow.*
