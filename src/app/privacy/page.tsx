import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { AtelierFooter } from '@/components/layout/AtelierFooter';
import { SITE } from '@/data/site';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy policy notice for Qasr Laban.',
  path: '/privacy',
});

export default function PrivacyPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Privacy', path: '/privacy' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]}
      />
      <section className="bg-alabaster py-16 text-espresso md:py-24">
        <div className="mx-auto max-w-[820px] space-y-6 px-5 text-[15px] leading-[1.78] text-umber md:px-10">
          <p>
            This policy describes how {SITE.name} handles enquiry and feedback information
            submitted on this website.
          </p>
          <h2 className="font-display-serif pt-4 text-3xl text-espresso">Information Submitted</h2>
          <p>
            Enquiries sent through the Partner &amp; Franchise form or Feedback modal are validated
            securely before being processed. In mock deployment mode, submissions are logged
            without persisting personal data to third-party databases.
          </p>
          <h2 className="font-display-serif pt-4 text-3xl text-espresso">Contact</h2>
          <p>
            Questions regarding this policy may be directed to{' '}
            <a href={SITE.phoneHref} className="text-bronze underline">
              {SITE.phoneDisplay}
            </a>{' '}
            or{' '}
            <a href={`mailto:${SITE.email}`} className="text-bronze underline">
              {SITE.email}
            </a>
            .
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
