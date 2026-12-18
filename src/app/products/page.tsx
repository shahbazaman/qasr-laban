import { Suspense } from 'react';
import Image from 'next/image';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { ProductsCatalog } from '@/components/interactive/ProductsCatalog';
import { FooterCompact } from '@/components/layout/FooterCompact';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export const metadata = buildPageMetadata({
  title: 'Our Menu',
  description:
    'Browse 27 chilled laban desserts, Koshari bowls, Louah slabs, Qashtutah cakes, and thick shakes by category.',
  path: '/products',
});

export default function ProductsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Our Products', path: '/products' },
  ]);

  return (
    <>
      <section className="on-blue relative flex min-h-[340px] items-end overflow-hidden bg-brand pt-36 pb-14 text-white md:min-h-[400px] md:pb-16">
        <Image
          src="/images/products-hero.svg"
          alt="Menu hero banner placeholder"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#003382]/65 via-transparent to-transparent"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 md:px-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our Products' }]} variant="dark" />
          <h1
            className="font-display-cond leading-[0.98] text-white"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
          >
            Our Menu
          </h1>
          <p className="mt-3 max-w-xl text-[17px] text-white/90">
            Signature layered puddings, soaked cakes, crisp pastry bowls, and cold-spun thick
            shakes crafted daily.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="mx-auto max-w-[1280px] px-5 py-20 text-brand">Loading menu…</div>}>
        <ProductsCatalog />
      </Suspense>

      <FooterCompact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
