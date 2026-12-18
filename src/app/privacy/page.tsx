import { SITE } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { FooterCompact } from '@/components/layout/FooterCompact';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'Placeholder privacy policy notice for the Laban House design-study website.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Placeholder"
        title="Privacy Policy"
        subtitle="Last updated: December 2026 — replace with legal counsel text before production launch."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[820px] space-y-6 px-5 text-[16px] leading-[1.75] text-brand/90 md:px-10">
          <p>
            This website is a design-study clone with placeholder copy and assets. Form submissions
            on the Franchise and Contact pages post to mock serverless route handlers and do not
            persist personal information to a database or third-party service by default.
          </p>
          <h2 className="font-display-cond pt-4 text-3xl text-brand">Data Collection</h2>
          <p>
            Before deploying a production version, document exactly which contact details are
            collected via enquiry forms, how long records are retained, and which processors (such
            as email delivery or CRM webhooks) receive those details.
          </p>
          <h2 className="font-display-cond pt-4 text-3xl text-brand">Analytics &amp; Cookies</h2>
          <p>
            Optional Vercel Web Analytics and Speed Insights are disabled by default behind the{' '}
            <code>NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS</code> environment flag.
          </p>
          <h2 className="font-display-cond pt-4 text-3xl text-brand">Contact</h2>
          <p>
            For privacy questions in your production deployment, update this notice with your
            verified email address (currently placeholder: <strong>{SITE.email}</strong>).
          </p>
        </div>
      </section>
      <FooterCompact />
    </>
  );
}
