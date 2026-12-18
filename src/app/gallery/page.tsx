import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GalleryGridLightbox } from '@/components/interactive/GalleryGridLightbox';
import { FooterStorefront } from '@/components/layout/FooterStorefront';

export const metadata = buildPageMetadata({
  title: 'Gallery',
  description:
    'Explore dessert moments, cobalt storefronts, and chilled thick shakes inside our interactive gallery.',
  path: '/gallery',
});

export default function GalleryPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Visual Moments"
        title="Our Gallery"
        subtitle="A curated look at layered textures, vibrant counter glow, and celebratory sharing boxes."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
      />
      <GalleryGridLightbox />
      <FooterStorefront />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
