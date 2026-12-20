import { Suspense } from 'react';
import Image from 'next/image';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { StoresDirectory } from '@/components/interactive/StoresDirectory';
import { FooterCompact } from '@/components/layout/FooterCompact';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata = buildPageMetadata({
  title: 'Our Locations',
  description:
    'Find the nearest Qasr Laban dessert outlet. Filter by region or search by city, area, or store name.',
  path: '/stores',
});

export default function StoresPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Find Our Stores', path: '/stores' },
  ]);

  return (
    <>
      <section className="on-blue relative flex min-h-[340px] items-end overflow-hidden bg-brand pt-36 pb-14 text-white md:min-h-[400px] md:pb-16">
        <Image
          src="/images/real/cta-bg.jpg"
          alt="Qasr Laban storefront exterior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#015de6]/85 via-[#015de6]/35 to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 md:px-10">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Find Our Stores' }]}
            variant="dark"
          />
          <h1
            className="font-display-cond leading-[0.98] text-white"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            Our Locations
          </h1>
          <p className="mt-3 max-w-xl text-[17px] text-white/90">
            Browse our verified outlets across Kerala — starting with Kondotty — complete with
            addresses, contact numbers, operating hours, and Google Maps links.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="mx-auto max-w-[1280px] px-5 py-20 text-brand">Loading outlets…</div>}>
        <StoresDirectory />
      </Suspense>

      <FooterCompact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
