# Fidelity Report (`FIDELITY_REPORT.md`)

Side-by-side comparison summary between the live reference (`https://www.feellaban.com/`) captured during Phase 1 and the Vercel-ready Next.js recreation built in this workspace.

## What Matches Closely

- **Visual System & Tokens:** Pure royal blue `#015de6` (`--color-brand`) + crisp white `#ffffff` (`--color-paper`), translucent blue hairlines (`rgba(1,93,230,0.30)` / `0.20`), rounded-pill controls, `rounded-3xl` cards, and `max-w-[1280px]` container with `px-5` mobile / `md:px-10` tablet+ padding.
- **Typography:** Exact open-license Google Fonts detected on the live site loaded via `next/font/google`: `Big Shoulders` (condensed uppercase display), `Public Sans` (body/UI), and `Bricolage Grotesque` (secondary preloaded accent).
- **Homepage Structure (13 sections):** Floating pill header (`68px`, `top: 24px`, hide-on-scroll-down), Hero with grid backdrop, Stats strip, Scroll-scrubbed `Our Story` manifesto with 3 inline pill images, `What is Laban?` + PMV cards + `Our Pillars` chip bar, arc-tilted `ProductsCarousel` with rotating starburst arrows, staggered `Differentiators` with scramble-decode eyebrow, dual-row solid/outlined `LABAN * DAILY` marquee, `Built for Growth` banner, interactive `Locations` rows, `Gallery` horizontal preview strip, sticky pinned `Reviews` stage with spinning seal + orbiting dot, exclusive `FAQ` accordion with outlined `01 / 06` counter, and `925px` full-bleed storefront CTA footer.
- **Complete Route Coverage:** All 9 live routes recreated (`/`, `/about-us`, `/products`, `/stores`, `/gallery`, `/blog`, `/blog/what-is-laban-dessert`, `/contact`, `/franchise`) with matching footer variants (full storefront CTA footer on editorial routes; compact solid `#015de6` footer on utility routes).
- **Motion Stack:** `Lenis` smooth scroll, SVG wave preloader, desktop cursor pill (`data-cursor`), CSS keyframes (`star-cw`, `star-ccw`, `hero-zoom`, `rise`, `page-in`), marquee pause-on-hover, and full `prefers-reduced-motion` support.

## Intentional Copyright Replacements

- **Media Assets:** All photography replaced with 34 lightweight, original royal-blue/sky-blue/cream SVG placeholders under `public/images/` sized to exact original aspect ratios.
- **Brand Identity & Copy:** Replaced logo and verbatim marketing text with neutral editable study identity (`Laban House` in `src/data/site.ts`) and lightly paraphrased copy across `src/data/`.
- **Map Embed:** Replaced Google Maps HQ embed with a privacy-friendly OpenStreetMap placeholder iframe on `/contact`.

## Improvements & Live Bugs Fixed

1. **Fixed `product-mango` HTTP 400 Image Bug:** The live homepage double-encoded `?dpl=` inside `/_next/image`. All images in our clone serve cleanly with zero 400s.
2. **Fixed London Map Pin Mismatch:** The live site linked `01 LONDON UK` to a Leicester address; corrected to a central London link.
3. **Fixed `LAVALEE` Typo:** Standardized spelling to `Layalee Velvet` everywhere.
4. **Normalized Menu Count:** Reconciled homepage stats (`27 Signature Products`) to match the 27 items in `/products`.
5. **Added Missing Standards:** Added `/privacy`, `/terms`, custom `not-found.tsx`, `error.tsx`, `global-error.tsx`, `loading.tsx`, `sitemap.ts`, `robots.ts` (`noindex` on previews), `manifest.webmanifest`, JSON-LD structured data, URL-synced query parameters on `/products` and `/stores`, and accessible keyboard/focus-return handling.

## QA Polish & Fixes Applied (Post-Audit)

- **Portaled Modals Above Floating Header:** Moved `/gallery` fullscreen Lightbox and `/contact` Feedback Modal to `document.body` via `createPortal` (`z-[100]`) and removed `transform` from `page-in` animation so `position: fixed` never gets trapped in a stacking context.
- **Floating Header & Cursor Polish:** Narrowed floating header pill to `max-w-[1040px]`, hid it cleanly on scroll-down (`opacity-0 pointer-events-none -translate-y-[165%]`), and bumped `CustomCursor` z-index/offset cleanly.
- **Seamless Hero Artwork:** Removed the visible white rectangle border and `"HERO VISUAL · 16:10"` label from `public/images/hero.svg`, added a centered `public/images/hero-mobile.svg` for `<1024px`, and moved the desktop `fill` layer outside `max-w-[1280px]` so it bleeds edge-to-edge.
- **Form Accessibility & Validation:** Added client-side Zod pre-validation on `/franchise` (preventing `POST 400` console errors on empty submit), immediate per-field error clearing, explicit `id`/`name` attributes across `/franchise`, `/contact`, and `/stores`, removed literal markdown asterisks in declaration copy, and hid native duplicate search clear button (`::-webkit-search-cancel-button`) on `/stores`.
- **Metadata & Typography Parity:** Deduplicated `<title>` suffixes across subpages, restored brand-first title on `/`, switched `Our Story` manifesto to sentence-case `font-sans`, unified tablet PMV card heading scale, thickened carousel chevron strokes, tightened FAQ heading clamp to 2 lines, and moved the storefront footer divider above the logo/nav row.

## Verification Status Note

- Initial live browser QA inspected all 10 routes across `1440px`, `820px`, `390px`, and overflow checks across `320–1920px`.
- Post-fix HTTP/API smoke tests passed for all 16 endpoints, 404 handling, security headers, and `/api/franchise` + `/api/feedback`.
- Automated browser re-verification timed out waiting for Chrome's `"Allow remote debugging?"` prompt (`context deadline exceeded`); approve the Chrome dialog to visually re-check the portaled modals and seamless hero.
- No live Turnstile widget key is active (env var placeholder provided in `.env.example`).
- No real email/CRM sending is executed by `/api/franchise` or `/api/feedback`; both validate with Zod and safely log mock submissions behind env-gated `TODO` stubs.
