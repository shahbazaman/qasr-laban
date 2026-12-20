import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { AtelierFooter } from '@/components/layout/AtelierFooter';
import { SITE } from '@/data/site';

export const metadata = buildPageMetadata({
  title: 'Terms of Use',
  description: 'Terms of use for Qasr Laban.',
  path: '/terms',
});

export default function TermsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms', path: '/terms' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]}
      />
      <section className="bg-alabaster py-16 text-espresso md:py-24">
        <div className="mx-auto max-w-[820px] space-y-6 px-5 text-[15px] leading-[1.78] text-umber md:px-10">
          <p>
            Welcome to {SITE.name}. Menu descriptions, operating hours, and store addresses are
            provided for convenience and may be updated seasonally without prior notice.
          </p>
          <h2 className="font-display-serif pt-4 text-3xl text-espresso">Orders &amp; Delivery</h2>
          <p>
            Dine-in and takeaway availability varies by outlet. Delivery orders placed via Swiggy
            and Zomato are governed by each platform&apos;s respective service terms.
          </p>
          <h2 className="font-display-serif pt-4 text-3xl text-espresso">Enquiries</h2>
          <p>
            For official enquiries, contact{' '}
            <a href={SITE.phoneHref} className="text-bronze underline">
              {SITE.phoneDisplay}
            </a>{' '}
            or visit our flagship outlet at Kondotty Bypass Road.
          </p>
        </div>
      </section>
      <AtelierFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
