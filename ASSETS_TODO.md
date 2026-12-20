# Assets To Replace (`ASSETS_TODO.md`)

All active UI currently uses **original generative CSS/SVG art plates** (`src/components/ui/ArtPlate.tsx`) and the custom **Qasr Arch Monogram** (`src/components/ui/QasrEmblem.tsx`) so zero clone-derived photo compositions ship in production.

*(Your previously uploaded blue Qasr Laban crest logo and older raster assets remain safely preserved on git branch **`clone-baseline`**.)*

| Slot | Where Used | Recommended Size & Ratio | Art Direction Notes |
|------|------------|--------------------------|---------------------|
| Hero Arched Portrait | `src/components/sections/PalaceHero.tsx` | `1200×1500` (`4:5`) | Moody dark-table overhead/45° shot of Mango Muhallabia under warm amber light |
| Signature Rail (8 cards) | `src/components/sections/SignatureRail.tsx` | `800×1000` (`4:5`) | Consistent dark obsidian slate surface with soft side lighting |
| Flavour Finder (4 moods) | `src/components/sections/FlavourFinder.tsx` | `1000×750` (`4:3`) | Close-up texture shots: cocoa pour, mango dice, pistachio crunch, caramel shake |
| Editorial Bento Arch | `src/components/sections/EditorialBento.tsx` | `1000×1250` (`4:5`) | Pistachio Koshari / layered cream macro portrait |
| Lookbook Archive (9 plates) | `src/components/interactive/GalleryGridLightbox.tsx` | `1000×1250` (`4:5`) | Mix of plated desserts, late-night Kondotty counter atmosphere, and takeaway boxes |
| Journal Featured Cover | `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` | `1600×900` (`16:9`) | Wide editorial table spread with layered bowls and spoons |
| Menu Catalog Cards (26) | `src/components/interactive/ProductsCatalog.tsx` | `1200×900` (`4:3`) | Clean uniform lighting matching dark or warm alabaster surfaces |
| Optional Brand Crest | `src/components/ui/QasrEmblem.tsx` | SVG or `512×512` transparent PNG | Gold/ivory variant of Qasr Laban crest if replacing monogram |
