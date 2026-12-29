# Aliganj Greens — Parts 1 & 2 (Residential Plot Landing Page)

**Aliganj Greens** is a mobile-first, luxury real-estate landing page for a conceptual residential plotted development in **Aliganj, Lucknow, Uttar Pradesh**.

## Progress

### Part 1 (Completed)
- React 19 + Vite 6 + TypeScript + Tailwind CSS v4 setup
- Design tokens, typography (`Cormorant Garamond` + `Plus Jakarta Sans`), SEO/Open Graph meta, and SVG favicon
- Centralized placeholder project data (`src/data/projectData.ts`)
- Reusable editorial section heading (`src/components/SectionHeading.tsx`)
- Sticky Navbar with accessible mobile drawer (`src/components/Navbar.tsx`)
- Hero section fitted cleanly above the fold (`src/components/Hero.tsx`)
- Project Introduction section (`src/components/ProjectIntro.tsx`)

### Part 2 (Completed)
- 6 optimized gallery & CTA architectural images (`public/images/`)
- Proposed Project Highlights feature cards (`src/components/Highlights.tsx`)
- Location section with editable placeholder distances & aligned Aliganj locality map (`src/components/LocationSection.tsx`)
- Responsive Gallery grid with keyboard-accessible lightbox (`src/components/Gallery.tsx`)
- Accessible FAQ accordion (`src/components/FAQSection.tsx`)
- Final closing CTA banner (`src/components/FinalCTA.tsx`)
- Footer, Privacy Policy modal, and smart sticky mobile CTA (`Footer.tsx`, `PrivacyModal.tsx`, `MobileStickyCTA.tsx`)
- Improved desktop navigation link font sizing (`15px` links, `14px` CTA)

### Upcoming (Part 3)
- Enquiry Form with client + server validation, Indian 10-digit mobile checks, duplicate guard & honeypot spam trap
- UTM (`utm_source`, `utm_campaign`, `utm_content`) & `fbclid` attribution capture + `sessionStorage` persistence
- Vercel Serverless API endpoint (`api/enquire.ts`), unit tests, deployment config, and full docs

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
