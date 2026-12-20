import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { AtelierFooter } from '@/components/layout/AtelierFooter';
import { FranchiseForm } from '@/components/interactive/FranchiseForm';

export const metadata = buildPageMetadata({
  title: 'Partner & Franchise',
  description:
    'Partner with Qasr Laban across Kerala, Tamil Nadu, and beyond. Join 30+ Egyptian-inspired dessert outlets.',
  path: '/franchise',
});

export default function FranchisePage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Partner', path: '/franchise' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Open a dessert lounge."
        subtitle="Join 30+ Egyptian-inspired outlets across Kerala and Tamil Nadu backed by standardized cold recipes and launch support."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Partner' }]}
        cta={{ label: 'Jump to Form', href: '#enquiry' }}
      />

      <section id="enquiry" className="bg-alabaster py-16 text-espresso md:py-24">
        <div className="mx-auto max-w-[920px] px-5 md:px-10">
          <div className="mb-10">
            <p className="font-mono text-[11px] tracking-[0.2em] text-bronze uppercase">
              Enquiry Application
            </p>
            <h2 className="font-display-serif mt-2 text-[clamp(2.3rem,4.6vw,3.6rem)] leading-[1.04] text-espresso">
              Become a Qasr Laban Partner
            </h2>
            <p className="mt-3 text-[15px] text-umber">
              Share your target city, background, and site details. Required fields are marked *.
            </p>
          </div>

          <FranchiseForm />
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
