# Phase 2 — Design Direction: **Qasr Laban Atelier**

> Preserved on branch `clone-baseline` for comparison/rollback: the previous `feellaban.com`-derived build.  
> This redesign transforms **Qasr Laban (`قصر لبن`)** into a visually and structurally original **contemporary Egyptian dessert house** across Kerala and Tamil Nadu — unrecognizable from `feellaban.com` in palette, typography, grid, navigation, hero, motion choreography, imagery style, and voice.

---

## 1. Brand Concept
- **Brand Name:** Qasr Laban (`قصر لبن`) — *"Palace of Chilled Milk"* *(real brand preserved; real 25 outlets with Kondotty first, central helpline `+91 77361 71519`, Official Instagram & Reels, Swiggy/Zomato/dine-in/takeaway, and Malabar food vlogger quotes).*
- **Positioning Statement:** Hand-layered Egyptian milk puddings, soaked cocoa sponges, and late-night dessert lounges stretching from Kondotty across Kerala and Tamil Nadu.
- **Personality (3 adjectives):** **Warm · Architectural · Unhurried**
- **Tone of Voice:** Calm, sensory, hospitable, and grounded — written like an independent pastry house rather than a loud franchise billboard. No shouting ALL-CAPS slogans, no exclamation spam.

---

## 2. Color System (Obsidian · Alabaster · Burnished Saffron · Cardamom)
Zero electric royal blue anywhere. Every text/surface pair exceeds WCAG AA:

| Token | Hex | Role | Verified Contrast |
|-------|-----|------|-------------------|
| `--bg-obsidian` | `#0F1412` | Primary dark canvas (hero, signature rail, reviews, footer) | Base |
| `--bg-obsidian-soft` | `#171E1B` | Elevated dark card / surface | Base |
| `--bg-alabaster` | `#F7F3EC` | Warm editorial light canvas (alternating bands) | Base |
| `--bg-ivory` | `#FFFDF8` | Light card surface | Base |
| `--ink-espresso` | `#1A1714` | Primary text on light | **16.4:1** on `#F7F3EC` |
| `--ink-umber` | `#5A5147` | Muted text on light | **6.9:1** on `#F7F3EC` |
| `--ink-ivory` | `#F5F0E6` | Primary text on dark | **15.8:1** on `#0F1412` |
| `--ink-linen` | `#B8B0A2` | Muted text on dark | **8.2:1** on `#0F1412` |
| `--accent-gold` | `#DFB15B` | Primary accent on dark (CTAs, rules, active tabs) | **9.0:1** on `#0F1412` |
| `--accent-bronze` | `#7A5312` | Primary accent on light (links, indices, active badges) | **6.1:1** on `#F7F3EC` |
| `--accent-cardamom` | `#3F5D47` | Culinary secondary tone (badges, art plates) | **6.5:1** on `#F7F3EC` |
| `--rule-light` | `rgba(26, 23, 20, 0.14)` | Hairline dividers on light | Decorative |
| `--rule-dark` | `rgba(245, 240, 230, 0.16)` | Hairline dividers on dark | Decorative |

---

## 3. Typography (Google Fonts via `next/font/google`)
- **Display Serif:** `Cormorant Garamond` (`400`, `500`, `600`, `700` + `italic`) — regal high-contrast editorial headlines, mixed-case with italic accent words (`-0.02em` tracking, `0.98–1.08` leading).
- **Body & UI Sans:** `DM Sans` (`400`, `500`, `600`, `700`) — clean calm legibility across copy, controls, and cards.
- **Architectural Index Mono:** `JetBrains Mono` (`400`, `500`) — uppercase micro-labels (`NO. 01`, `12:30 — 00:30`, `KONDOTTY · KL`).

---

## 4. Shape Language & Iconography
- **Radii:** Sharp rectilinear cards (`rounded-none` / `rounded-[2px]`) paired with signature **pointed/rounded Egyptian arch portrait frames** (`rounded-t-full rounded-b-none`) — completely replacing `rounded-full` pills and bubbly `36px` cards.
- **Depth:** Flat editorial elegance with crisp `1px` hairline borders and restrained ambient elevation on floating overlays only.
- **Buttons:** Rectilinear architectural buttons (`px-7 py-3.5 rounded-[2px]`) + animated hairline-underline links with directional thin arrows.
- **Icons:** `lucide-react` at thin `1.4px` stroke weight; original inline **Qasr Arch Monogram** SVG emblem (`ق` arch silhouette).

---

## 5. Imagery & Art Direction
- Original **generative editorial art plates** (`src/components/ui/ArtPlate.tsx`) combining layered culinary tones (saffron mango, cardamom pistachio, dark ganache cocoa, rose velvet, toasted caramel, cream alabaster), subtle CSS grain overlay, delicate geometric arch/crescent linework, and index typography — completely replacing clone-derived photo compositions.
- Real photography drop-in slots with exact dimensions and aspect ratios are catalogued in `ASSETS_TODO.md`.

---

## 6. Motion Language
- **Personality:** *Silky, poised, architectural* — smooth exponential deceleration without bouncy cartoon overshoots.
- **Tokens:**
  - `--ease-palace`: `cubic-bezier(0.19, 1, 0.22, 1)`
  - `--ease-curtain`: `cubic-bezier(0.76, 0, 0.24, 1)`
  - `--dur-quick`: `180ms`
  - `--dur-base`: `380ms`
  - `--dur-editorial`: `720ms`
  - `--dur-grand`: `980ms`
- **Signature Moments (all 100% new vs. original):**
  1. **Zero-blocker Hero Curtain Line & Serif Clip Reveal** (fast LCP, no white preloader!).
  2. **Scroll-Linked Vertical Craft Timeline** (`01 Chill → 02 Layer → 03 Finish`) with live growing gold progress rule.
  3. **Drag/Snap Horizontal Signature Rail** with pointer tilt sheen and live `01 / 08` progress track.
  4. **Interactive Flavour Finder** with instant smooth mood switching and pairing reveal.
  5. **Scroll-Velocity Ribbon Ticker** drifting subtly with scroll direction (`◆` gold diamonds).
  6. **Malabar Vlogger Quote Wall** with interactive featured-quote crossfade switcher.
  7. **Full-Screen Obsidian Navigation Overlay** with staggered editorial serif links on mobile/tablet.
- **Accessibility:** Every reveal honors `prefers-reduced-motion: reduce` with immediate static states; only `transform`, `opacity`, and `clip-path` are animated.
