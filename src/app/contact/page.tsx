import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { FooterCompact } from '@/components/layout/FooterCompact';
import { PillButton } from '@/components/ui/PillButton';
import { SocialIcon } from '@/components/ui/SocialIcons';
import { FeedbackModal } from '@/components/interactive/FeedbackModal';

export const metadata = buildPageMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Qasr Laban HQ for general enquiries, feedback, or franchise partnerships.',
  path: '/contact',
});

export default function ContactPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Talk to Us"
        title="Get in Touch"
        subtitle="Reach Qasr Laban's central helpline (+91 77361 71519), follow our Official Instagram, or order via dine-in, takeaway, Swiggy, and Zomato."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 md:px-10 lg:grid-cols-12">
          {/* Left: HQ Contact Details */}
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display-cond text-4xl text-brand md:text-5xl">Talk to Us</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-brand/25 bg-white p-6">
                <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
                <h3 className="mt-3 text-xs font-bold tracking-[0.12em] text-brand/70 uppercase">
                  Headquarters
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-brand">{SITE.hqAddress}</p>
              </div>
              <div className="rounded-3xl border border-brand/25 bg-white p-6">
                <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
                <h3 className="mt-3 text-xs font-bold tracking-[0.12em] text-brand/70 uppercase">
                  Central Helpline
                </h3>
                <a
                  href={SITE.phoneHref}
                  className="mt-2 block text-[15px] font-semibold text-brand hover:underline"
                >
                  {SITE.phoneDisplay}
                </a>
                <h3 className="mt-4 flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-brand/70 uppercase">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </h3>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-1 block text-[15px] font-semibold text-brand hover:underline"
                >
                  {SITE.email}
                </a>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <PillButton href={SITE.whatsappHref} variant="blue" external>
                WhatsApp Enquiry
              </PillButton>
              <FeedbackModal />
            </div>

            <div className="flex items-center gap-3 pt-2">
              {SITE.socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand/30 text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <SocialIcon name={s.key} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Franchise Enquiries Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-brand bg-brand-soft/45 p-8 md:p-10">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-brand/75 uppercase">
                  Expansion
                </p>
                <h2 className="font-display-cond mt-2 text-4xl leading-none text-brand">
                  Franchise Enquiries
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-brand/88">
                  Interested in bringing our cobalt dessert counter to your city or shopping mall?
                  Complete the structured four-step application form for a faster review.
                </p>
              </div>
              <div className="mt-8">
                <PillButton href="/franchise#enquiry" variant="blue">
                  Open Franchise Form
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="bg-white pb-20 md:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <h2 className="font-display-cond mb-5 text-4xl text-brand">Find Us</h2>
          <div className="overflow-hidden rounded-[28px] border border-brand/25 bg-brand-soft">
            <iframe
              title="Qasr Laban Kondotty map location"
              src={SITE.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 md:h-[440px]"
            />
          </div>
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
