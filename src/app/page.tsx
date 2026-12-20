import { buildPageMetadata } from '@/lib/seo';
import { SITE } from '@/data/site';
import {
  HERO_OVERLAP_CLASS,
  HeroBackground,
  HeroSection,
} from '@/components/sections/HeroSection';
import { StatsStrip } from '@/components/sections/StatsStrip';
import { StoryManifesto } from '@/components/sections/StoryManifesto';
import { WhatIsLabanSection } from '@/components/sections/WhatIsLabanSection';
import { ProductsCarousel } from '@/components/sections/ProductsCarousel';
import { DifferentiatorsSection } from '@/components/sections/DifferentiatorsSection';
import { MarqueeBand } from '@/components/sections/MarqueeBand';
import { GrowthBanner } from '@/components/sections/GrowthBanner';
import { LocationsPreview } from '@/components/sections/LocationsPreview';
import { GalleryPreview } from '@/components/sections/GalleryPreview';
import { StickyReviews } from '@/components/sections/StickyReviews';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FooterStorefront } from '@/components/layout/FooterStorefront';

export const metadata = buildPageMetadata({
  title: `${SITE.name} | Laban Desserts, Cakes & Thick Shakes in India`,
  description: SITE.description,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <div className="relative">
        {/* Bottom layer: fixed/sticky hero background image */}
        <HeroBackground />

        {/* Top layer: hero copy + rising content sheet sliding over the fixed image */}
        <div className={`relative z-10 ${HERO_OVERLAP_CLASS}`}>
          <HeroSection />
          <div className="relative rounded-t-[32px] bg-paper pt-4 shadow-[0_-24px_60px_-20px_rgba(1,93,230,0.18)] md:rounded-t-[44px] md:pt-6">
            <StatsStrip />
            <StoryManifesto />
          </div>
        </div>
      </div>
      <WhatIsLabanSection />
      <ProductsCarousel />
      <DifferentiatorsSection />
      <MarqueeBand />
      <GrowthBanner />
      <LocationsPreview />
      <GalleryPreview />
      <StickyReviews />
      <FaqAccordion />
      <FooterStorefront />
    </>
  );
}
