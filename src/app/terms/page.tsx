import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { FooterCompact } from '@/components/layout/FooterCompact';

export const metadata = buildPageMetadata({
  title: 'Terms of Use',
  description: 'Placeholder terms of use for the Laban House design-study website.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Placeholder"
        title="Terms of Use"
        subtitle="Last updated: December 2026 — replace with legal counsel text before production launch."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms of Use' }]}
      />
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[820px] space-y-6 px-5 text-[16px] leading-[1.75] text-brand/90 md:px-10">
          <p>
            This application is a non-commercial design-study recreation built for technical
            evaluation and deployment readiness on Vercel. All imagery, brand wordmarks, store
            addresses, and copy are placeholders.
          </p>
          <h2 className="font-display-cond pt-4 text-3xl text-brand">Franchise Submissions</h2>
          <p>
            Completing the enquiry form does not constitute a binding offer, reservation of
            territory, or franchise agreement.
          </p>
          <h2 className="font-display-cond pt-4 text-3xl text-brand">Intellectual Property</h2>
          <p>
            Swap placeholder assets inside <code>public/images/</code> and update{' '}
            <code>src/data/site.ts</code> with your own licensed brand materials prior to public
            release.
          </p>
        </div>
      </section>
      <FooterCompact />
    </>
  );
}
