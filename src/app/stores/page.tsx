import { Suspense } from 'react';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { StoresDirectory } from '@/components/interactive/StoresDirectory';
import { AtelierFooter } from '@/components/layout/AtelierFooter';

export const metadata = buildPageMetadata({
  title: 'Our Lounges',
  description:
    'Locate Qasr Laban across Kerala starting with Kondotty. View addresses, phone numbers, operating hours, and map links.',
  path: '/stores',
});

export default function StoresPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Lounges', path: '/stores' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="25 Verified Outlets · Kerala"
        title="Our Lounges"
        subtitle="Starting with our Kondotty flagship (No. 01). Filter by district or search by street, landmark, or phone number."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Lounges' }]}
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-[1380px] px-5 py-20 font-mono text-xs text-umber uppercase">
            Loading lounges…
          </div>
        }
      >
        <StoresDirectory />
      </Suspense>

      <AtelierFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
