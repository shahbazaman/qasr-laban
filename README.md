# Laban House — Design-Study Clone (Next.js + Vercel)

A clean, production-quality, fully responsive **design-study clone** of `feellaban.com`, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**. All photography, brand marks, and marketing copy are replaced with original lightweight SVG placeholders and editable mock content in `src/data/`.

> **Note:** Inspection of the live site confirmed it is a **dessert brand showcase & franchise-lead website** (no online prices, cart, checkout, or product detail pages). Per project requirements, fake e-commerce flows were skipped in favor of faithfully recreating every real interactive experience from the original.

## Tech Stack

- **Framework:** Next.js (App Router + Turbopack, Node `>=20`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`)
- **Typography:** Self-hosted via `next/font/google` (`Big Shoulders`, `Public Sans`, `Bricolage Grotesque`)
- **Motion:** `lenis` smooth scroll (disabled for `prefers-reduced-motion`), CSS keyframes, scroll-scrubbed manifesto highlight, scramble-decode eyebrow, marquee (pause on hover), sticky pinned reviews stage, custom cursor bubble, SVG wave preloader
- **Validation & API:** `zod` + Next.js serverless Route Handlers (`/api/franchise`, `/api/feedback`)
- **Analytics (off by default):** `@vercel/analytics` + `@vercel/speed-insights` behind `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS`

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Production Build Check

```bash
npm run check:casing
npm run typecheck
npm run lint
npm run build
npm run start
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Production build (must pass with zero errors for Vercel) |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run check:casing` | Verify exact Linux case-sensitive import paths |
| `npm run format` | Format source files with Prettier |

## Folder Structure

```text
/
├── public/
│   ├── images/               # 35 original SVG placeholder assets
│   └── manifest.webmanifest  # Web App Manifest
├── scripts/
│   ├── check-casing.mjs      # Linux import casing verifier
│   └── generate-placeholders.mjs
└── src/
    ├── app/                  # App Router pages, metadata, OG, sitemap, robots, API routes
    ├── components/
    │   ├── interactive/      # ProductsCatalog, StoresDirectory, GalleryGridLightbox, FranchiseForm, FeedbackModal
    │   ├── layout/           # Header, MobileNavDrawer, FooterStorefront, FooterCompact, PageHero
    │   ├── motion/           # SmoothScroll, Preloader, CustomCursor, RevealBlock, ScrambleText
    │   ├── sections/         # All 12 homepage sections
    │   └── ui/               # PillButton, StarburstIcon, BrandLogo, ArabicWatermark, Breadcrumbs, SkipLink
    ├── data/                 # Typed editable content (site, products, stores, reviews, faqs, blog, gallery, pages)
    └── lib/                  # cn, seo, validation helpers
```

## Editing Content & Swapping Assets

1. **Rebrand in one line:** Update `SITE.name` and contact fields inside `src/data/site.ts`.
2. **Menu, Stores, Reviews, FAQs, Blog, Gallery:** Edit the matching typed file under `src/data/`.
3. **Swap placeholder images:** Drop real `.webp`/`.jpg`/`.png` files into `public/images/` and update the matching file paths in `src/data/` — see [ASSETS_TODO.md](./ASSETS_TODO.md) for exact aspect ratios and locations.

## Environment Variables

Copy `.env.example` to `.env.local` (never commit real secrets):

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL for metadata, `sitemap.xml`, `robots.txt`, and OG tags.
- `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS` — Set to `true` to enable Vercel Analytics & Speed Insights.
- `CONTACT_EMAIL` / `RESEND_API_KEY` / `CRM_WEBHOOK_URL` / `GOOGLE_SHEETS_WEBHOOK_URL` — Optional backend form integration stubs in `src/app/api/*/route.ts`.

## Deploy to Vercel

### 1. Push to GitHub

```bash
git status
git add .
git commit -m "Initial Vercel-ready Laban House clone"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Deploy via Vercel Dashboard

1. Open [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Vercel auto-detects **Next.js** (build command: `next build`, install/output: defaults).
3. Add environment variables from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your production domain).
4. Click **Deploy**.

### 3. Deploy via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel          # Preview deployment (automatically marked noindex via VERCEL_ENV)
vercel --prod   # Production deployment
```

### 4. Post-Deploy Checklist

- Verify the preview URL loads cleanly with zero console errors.
- Test every route (`/`, `/about-us`, `/products`, `/stores`, `/gallery`, `/blog`, `/blog/what-is-laban-dessert`, `/contact`, `/franchise`, `/privacy`, `/terms`, `/nonexistent` 404).
- Test URL-synced filtering on `/products` and `/stores`, lightbox on `/gallery`, FAQ accordion, carousel, feedback modal, and franchise enquiry form.
- Run Lighthouse on the live URL (Performance, Accessibility, Best Practices, SEO).
- Add your custom domain in **Vercel → Project Settings → Domains** and configure the shown DNS `A`/`CNAME` records.

### Preview Deployments & Rollbacks

- Every pushed branch or pull request automatically gets an isolated preview URL and sends `noindex` headers via `VERCEL_ENV`.
- To roll back a production release, open **Vercel → Deployments**, choose a prior healthy deployment, click `…` → **Promote to Production**.

## Manual Verification Checklist

- [ ] No horizontal overflow at `320`, `390`, `430`, `768`, `820`, `1024`, `1280`, `1440`, `1920px`.
- [ ] Skip-to-content link works on first `Tab`.
- [ ] Mobile/tablet nav drawer traps scroll, closes on `Escape`, and returns focus to the trigger.
- [ ] Featured products carousel supports click, swipe, and Left/Right arrow keys.
- [ ] Gallery lightbox supports click, arrow keys, and `Escape`.
- [ ] Franchise & Feedback forms validate errors clearly and render success states.
- [ ] `prefers-reduced-motion: reduce` disables Lenis, preloader, marquee, and spin animations.
