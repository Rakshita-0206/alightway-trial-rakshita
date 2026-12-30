# Aliganj Greens — Residential Plot Landing Page

A modern, mobile-first, conversion-focused landing page for a conceptual residential plotted development project in **Aliganj, Lucknow, Uttar Pradesh**.

> **Placeholder Notice:** Brand name (*Aliganj Greens*), starting price (`₹XX Lakhs`), plot sizes (`XX – XX Sq. Yards`), landmark distances (`XX km`), contact details, FAQ answers, and imagery are placeholders/illustrative assets. No approvals, legal certifications, possession dates, or developer credentials are claimed. All project content can be updated in a single centralized file: `src/data/projectData.ts`.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (warm alabaster, deep forest green, charcoal, and subtle antique gold design tokens)
- **Typography:** Cormorant Garamond (editorial serif headings) + Plus Jakarta Sans (clean UI & body)
- **Icons:** Lucide React (`lucide-react`)
- **Backend / Enquiry Endpoint:** Vercel Serverless Function (`api/enquire.ts`) + matching local Vite dev middleware (`vite.config.ts`)
- **Testing:** Built-in Node.js test runner (`node --experimental-strip-types --test`)

---

## Project Structure

```text
├── api/
│   └── enquire.ts             # Vercel Serverless Function (POST /api/enquire)
├── public/
│   ├── favicon.svg            # Brand monogram SVG favicon
│   └── images/                # Local high-res architectural & landscape visuals
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky navigation bar + accessible mobile drawer
│   │   ├── Hero.tsx           # Hero banner, price-from line, dual CTAs, trust indicators
│   │   ├── ProjectIntro.tsx   # Project introduction split layout
│   │   ├── Highlights.tsx     # Proposed feature cards with Lucide icons
│   │   ├── LocationSection.tsx# Locality overview, editable landmark distances & map embed
│   │   ├── Gallery.tsx        # Responsive gallery grid + keyboard-accessible lightbox
│   │   ├── EnquirySection.tsx # Validated enquiry form with duplicate guard & live states
│   │   ├── FAQSection.tsx     # Accessible accordion FAQ
│   │   ├── FinalCTA.tsx       # Closing conversion banner
│   │   ├── Footer.tsx         # Brand footer, quick links, contact placeholders, disclaimer
│   │   ├── MobileStickyCTA.tsx# Smart mobile bar (hidden on hero & enquiry form)
│   │   ├── PrivacyModal.tsx   # Placeholder Privacy Policy dialog
│   │   └── SectionHeading.tsx # Reusable editorial section heading
│   ├── data/
│   │   └── projectData.ts     # Single source of truth for all editable placeholder copy
│   ├── lib/
│   │   ├── attribution.ts     # UTM & fbclid capture + sessionStorage persistence
│   │   ├── validation.ts      # Shared client validation (Indian 10-digit mobile, etc.)
│   │   └── api.ts             # Fetch client with timeout & error handling
│   ├── types/
│   │   └── enquiry.ts         # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tests/
│   └── core.test.ts           # Unit tests for validation & UTM/fbclid tracking
├── .env.example
├── vercel.json
└── vite.config.ts
```

---

## Getting Started (Local Development)

### Prerequisites
- Node.js 20+ (tested on Node.js 24)
- npm 10+

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
The local Vite dev server includes middleware mimicking `/api/enquire`, so submitting the enquiry form locally performs a real HTTP `POST` request, runs server-side validation, logs the received payload (including UTM & `fbclid` values) to the terminal, and returns a real JSON response with a generated reference ID (`AG-XXXXXX`).

### Run Type-Check, Unit Tests & Production Build
```bash
npm run typecheck
npm test
npm run build
npm run preview
```

---

## Enquiry Form Submission Mechanism

The form submits via `POST /api/enquire` with the following payload shape:

```json
{
  "name": "Example User",
  "phone": "9876543210",
  "budget": "20-30 Lakhs",
  "consent": true,
  "utm_source": "facebook",
  "utm_campaign": "aliganj_launch",
  "utm_content": "creative_01",
  "fbclid": "ABC123"
}
```

### Server-side safeguards in `api/enquire.ts`
- Normalizes Indian mobile numbers (accepts optional `+91`, leading `91` for 12 digits, leading `0` for 11 digits, spaces, and hyphens) and strictly enforces `/^[6-9]\d{9}$/`.
- Validates `name`, `budget` (against the allowed whitelist), and `consent === true`.
- Silent honeypot field (`company_website`) to block automated spam submissions.
- Client-side duplicate-submission protection (in-flight lock + 60-second identical payload guard).
- Structured runtime logging (`[ALIGANJ_GREENS_ENQUIRY]`) so every lead and attribution field is immediately inspectable in **Vercel → Logs**, even before connecting a CRM or email provider.

---

## Environment Variables (Optional Lead Forwarding)

Copy `.env.example` to `.env.local` for local testing or configure these variables in your **Vercel Project Settings → Environment Variables**. No API keys are hardcoded.

| Variable | Required? | Purpose |
| --- | --- | --- |
| `LEAD_WEBHOOK_URL` | Optional | Forwards the full JSON payload (including UTM & `fbclid`) to any webhook: Google Sheets Apps Script Web App, Zapier, Make, n8n, or CRM. |
| `WEB3FORMS_ACCESS_KEY` | Optional | Sends email notifications via Web3Forms server-side API. |
| `RESEND_API_KEY` | Optional | Sends formatted HTML lead emails via Resend (pair with `LEAD_NOTIFICATION_EMAIL`). |
| `LEAD_NOTIFICATION_EMAIL` | Optional | Destination inbox for Resend notifications. |
| `LEAD_FROM_EMAIL` | Optional | Verified sender address for Resend (defaults to `onboarding@resend.dev`). |
| `VITE_ENQUIRY_ENDPOINT` | Optional | Override the frontend submission endpoint (defaults to `/api/enquire`). |

> **Default Mode:** When no forwarding environment variable is set, `/api/enquire` still validates, processes, logs the structured payload (including `utm_source`, `utm_campaign`, `utm_content`, and `fbclid`) inside Vercel Function Logs, and returns HTTP `200` with a reference ID and captured attribution summary.

---

## How UTM & Facebook Click ID (`fbclid`) Tracking Works

1. On landing page load, `captureAttribution()` reads `utm_source`, `utm_campaign`, `utm_content`, and `fbclid` from `window.location.search`.
2. Non-empty parameters are merged with and stored in `sessionStorage` (`aliganj_greens_attribution_v1`), with an in-memory fallback if storage is blocked in private browsing.
3. Missing parameters gracefully default to `""` (empty string) and never break submission.
4. When a visitor scrolls through sections or re-navigates without query params in the URL, stored attribution values are preserved throughout the session.
5. On form submit, `getCurrentAttribution()` attaches all four values alongside `name`, `phone`, `budget`, and `consent` in the `POST /api/enquire` JSON payload.

Test URL example:
```text
https://your-deployment.vercel.app/?utm_source=facebook&utm_campaign=aliganj_launch&utm_content=creative_01&fbclid=ABC123
```

---

## Deployment (Vercel)

This project is pre-configured for free deployment on **Vercel** via `vercel.json`:

1. Push the repository to GitHub (or deploy directly with the Vercel CLI).
2. Run:
   ```bash
   npx vercel --prod
   ```
   Or connect the GitHub repository inside the Vercel dashboard — Vercel auto-detects Vite + the `api/enquire.ts` serverless function.
3. (Optional) Add `LEAD_WEBHOOK_URL`, `WEB3FORMS_ACCESS_KEY`, or `RESEND_API_KEY` + `LEAD_NOTIFICATION_EMAIL` in **Project Settings → Environment Variables** and redeploy.

---

## Checklist Before Going Live With Real Project Data

Update `src/data/projectData.ts` and `public/images/` with:
- [ ] Official brand name & logo mark
- [ ] Verified starting price and plot sizes (`XX – XX Sq. Yards`)
- [ ] Confirmed site address, exact Google Maps pin, and verified landmark distances
- [ ] Real contact phone number & email address
- [ ] Real site photography & approved layout plans
- [ ] Verified regulatory/RERA disclosures & legal FAQ answers
- [ ] Finalized Privacy Policy text in `src/components/PrivacyModal.tsx`
- [ ] Connected CRM, Google Sheet webhook, or email forwarding variable in Vercel
