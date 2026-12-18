import { buildPageMetadata } from '@/lib/seo';
import { SITE } from '@/data/site';
import { HeroSection } from '@/components/sections/HeroSection';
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
      <HeroSection />
      <StatsStrip />
      <StoryManifesto />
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
