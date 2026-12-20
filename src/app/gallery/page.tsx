import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GalleryGridLightbox } from '@/components/interactive/GalleryGridLightbox';
import { AtelierFooter } from '@/components/layout/AtelierFooter';

export const metadata = buildPageMetadata({
  title: 'Lookbook',
  description: 'Editorial dessert mood plates and atelier archive from Qasr Laban.',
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
        eyebrow="Visual Archive"
        title="Lookbook"
        subtitle="Click any plate to inspect full-screen. Use arrow keys or Escape to navigate."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
      />
      <GalleryGridLightbox />
      <AtelierFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
