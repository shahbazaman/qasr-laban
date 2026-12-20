import { Suspense } from 'react';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { ProductsCatalog } from '@/components/interactive/ProductsCatalog';
import { AtelierFooter } from '@/components/layout/AtelierFooter';

export const metadata = buildPageMetadata({
  title: 'The Menu',
  description:
    'Browse 26 chilled milk puddings, Koshari bowls, soaked cakes, Louah slabs, and thick shakes.',
  path: '/products',
});

export default function ProductsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/products' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="The Cold Counter"
        title="Our Menu"
        subtitle="Layered milk puddings, soaked cocoa sponges, crisp kunafa bowls, and thick shakes — available for dine-in, takeaway, Swiggy, and Zomato."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Menu' }]}
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-[1380px] px-5 py-20 font-mono text-xs text-umber uppercase">
            Loading menu…
          </div>
        }
      >
        <ProductsCatalog />
      </Suspense>

      <AtelierFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
