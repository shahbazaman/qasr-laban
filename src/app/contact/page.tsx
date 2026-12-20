import { Mail, MapPin, Phone, Instagram } from 'lucide-react';
import { SITE } from '@/data/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { AtelierFooter } from '@/components/layout/AtelierFooter';
import { AtelierButton } from '@/components/ui/AtelierButton';
import { FeedbackModal } from '@/components/interactive/FeedbackModal';

export const metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Reach Qasr Laban via central helpline +91 77361 71519, Official Instagram, or visit our Kondotty flagship.',
  path: '/contact',
});

export default function ContactPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Talk to the House"
        title="Get in Touch"
        subtitle="Central helpline +91 77361 71519, Qasr Laban Official Instagram, or order via dine-in, takeaway, Swiggy, and Zomato."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="bg-alabaster py-16 text-espresso md:py-24">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 md:px-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display-serif text-4xl text-espresso md:text-5xl">
              Direct lines
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-espresso/14 bg-ivory p-6">
                <MapPin className="h-5 w-5 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                  Flagship Lounge (No. 01)
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-espresso">{SITE.hqAddress}</p>
                <p className="mt-1 font-mono text-[11px] text-umber">12:30 PM – 12:30 AM</p>
              </div>

              <div className="border border-espresso/14 bg-ivory p-6">
                <Phone className="h-5 w-5 text-bronze" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                  Central Helpline
                </h3>
                <a
                  href={SITE.phoneHref}
                  className="mt-2 block font-mono text-[15px] font-medium text-espresso hover:text-bronze hover:underline"
                >
                  {SITE.phoneDisplay}
                </a>
                <h3 className="mt-5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-bronze uppercase">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Email</span>
                </h3>
                <a
                  href={`mailto:${SITE.email}`}
                  className="mt-1 block text-[14px] text-espresso hover:text-bronze hover:underline"
                >
                  {SITE.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <AtelierButton href={SITE.whatsappHref} tone="dark" external>
                WhatsApp Helpline
              </AtelierButton>
              <AtelierButton href={SITE.instagramUrl} tone="ghost-light" external>
                <Instagram className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                Official Instagram
              </AtelierButton>
              <FeedbackModal />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-gold/30 bg-obsidian p-8 text-[#f5f0e6] md:p-10">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  Expansion
                </p>
                <h2 className="font-display-serif mt-3 text-[38px] leading-[1.04]">
                  Bring Qasr Laban to your city.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-linen">
                  Partner with our 30+ outlet network across Kerala and Tamil Nadu. Submit your
                  site and city details through our structured enquiry form.
                </p>
              </div>
              <div className="mt-8">
                <AtelierButton href="/franchise#enquiry" tone="gold">
                  Open Partner Form
                </AtelierButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-alabaster pb-20 md:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <h2 className="font-display-serif mb-5 text-4xl text-espresso">Find Kondotty</h2>
          <div className="overflow-hidden border border-espresso/14 bg-ivory">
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

      <AtelierFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
