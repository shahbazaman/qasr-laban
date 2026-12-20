import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { FooterCompact } from '@/components/layout/FooterCompact';
import { FranchiseForm } from '@/components/interactive/FranchiseForm';
import { ScrambleText } from '@/components/motion/ScrambleText';

export const metadata = buildPageMetadata({
  title: 'Franchise',
  description:
    'Partner with Qasr Laban and launch a high-energy modern dessert counter in your city.',
  path: '/franchise',
});

export default function FranchisePage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Franchise', path: '/franchise' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Why Qasr Laban?"
        subtitle="Join 30+ vibrant dessert outlets across Kerala and Tamil Nadu backed by creamy Egyptian-inspired recipes, bold royal-blue identity, and hands-on launch support."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Franchise' }]}
        cta={{ label: 'Jump to Enquiry Form', href: '#enquiry' }}
      />

      <section id="enquiry" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[920px] px-5 md:px-10">
          <div className="mb-10">
            <p className="font-display text-[15px] font-bold tracking-[0.12em] text-brand uppercase">
              <ScrambleText text="FRANCHISE ENQUIRY FORM" />
            </p>
            <h2
              className="font-display-cond mt-2 leading-[1.02] text-brand"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              Become a Qasr Laban Partner
            </h2>
            <p className="mt-3 text-[16px] text-brand/85">
              Share your target city, background, and site details below. All fields marked with *
              are required.
            </p>
          </div>

          <FranchiseForm />
        </div>
      </section>

      <FooterCompact />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
