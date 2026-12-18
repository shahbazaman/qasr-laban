import Image from 'next/image';
import { Check } from 'lucide-react';
import { ABOUT_CONTENT } from '@/data/pages';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { FooterStorefront } from '@/components/layout/FooterStorefront';
import { RevealBlock } from '@/components/motion/RevealBlock';
import { PillButton } from '@/components/ui/PillButton';

export const metadata = buildPageMetadata({
  title: 'About Us | Our Story & Vision',
  description:
    'Learn how Feel Laban brought Egyptian dessert traditions to 90+ outlets across 60+ cities.',
  path: '/about-us',
});

export default function AboutUsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
  ]);

  return (
    <>
      <PageHero
        eyebrow={ABOUT_CONTENT.heroEyebrow}
        title={ABOUT_CONTENT.heroTitle}
        subtitle={ABOUT_CONTENT.heroSubtitle}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />

      {/* Editorial Narrative + Tilted Photo Stack */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:items-center">
          <RevealBlock className="space-y-6 lg:col-span-6">
            <h2
              className="font-display-cond leading-[1.03] text-brand"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.5rem)' }}
            >
              {ABOUT_CONTENT.narrativeTitle}
            </h2>
            {ABOUT_CONTENT.narrativeParagraphs.map((p, idx) => (
              <p key={idx} className="text-[16px] leading-[1.7] text-brand/88 md:text-[17px]">
                {p}
              </p>
            ))}
            <blockquote className="rounded-3xl border border-brand/25 bg-brand-soft/55 p-6 font-display-cond text-2xl leading-[1.15] text-brand md:p-8 md:text-3xl">
              &ldquo;{ABOUT_CONTENT.blockquote}&rdquo;
            </blockquote>
          </RevealBlock>

          <RevealBlock delayMs={100} className="relative flex justify-center lg:col-span-6">
            <div className="relative w-full max-w-[440px]">
              <div className="relative z-20 -rotate-2 overflow-hidden rounded-[32px] border-8 border-white bg-white shadow-[0_40px_80px_-30px_rgba(1,93,230,0.35)]">
                <Image
                  src="/images/real/gallery-3.png"
                  alt="Guest holding a box of Layalee Velvet"
                  width={720}
                  height={900}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 z-30 hidden w-40 rotate-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:block">
                <Image
                  src="/images/real/mango.jpg"
                  alt="Mango layered dessert"
                  width={480}
                  height={300}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-4 z-30 hidden w-40 -rotate-6 overflow-hidden rounded-2xl border-4 border-white shadow-lg sm:block">
                <Image
                  src="/images/real/lotus-shake.jpg"
                  alt="Caramel thick shake"
                  width={480}
                  height={300}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-white py-6">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <div className="grid grid-cols-2 divide-y divide-brand/20 overflow-hidden rounded-3xl border border-brand/25 md:grid-cols-4 md:divide-x md:divide-y-0">
            {ABOUT_CONTENT.metrics.map((m) => (
              <div key={m.label} className="p-7 text-center md:p-9">
                <p className="font-display-cond text-5xl leading-none text-brand md:text-6xl">
                  {m.value}
                </p>
                <p className="mt-2 text-xs font-bold tracking-[0.12em] text-brand/75 uppercase">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Possibilities + More Ways */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 md:grid-cols-2 md:px-10">
          <RevealBlock className="on-blue rounded-3xl bg-brand p-8 text-white md:p-11">
            <h2 className="font-display-cond text-3xl leading-[1.05] text-white md:text-4xl">
              {ABOUT_CONTENT.possibilitiesTitle}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/92">
              {ABOUT_CONTENT.possibilitiesBody}
            </p>
          </RevealBlock>
          <RevealBlock
            delayMs={80}
            className="rounded-3xl border border-brand/25 bg-brand-soft/45 p-8 text-brand md:p-11"
          >
            <h2 className="font-display-cond text-3xl leading-[1.05] text-brand md:text-4xl">
              {ABOUT_CONTENT.moreWaysTitle}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-brand/88">
              {ABOUT_CONTENT.moreWaysBody}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* 7-Point Why List */}
      <section className="bg-white pb-20 md:pb-28">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2
              className="font-display-cond leading-[1] text-brand"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              {ABOUT_CONTENT.whyHeading}
            </h2>
            <PillButton href="/franchise#enquiry" variant="blue">
              Partner With Us
            </PillButton>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ABOUT_CONTENT.whyPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 rounded-2xl border border-brand/20 bg-white p-5 transition-colors hover:border-brand"
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[15px] leading-relaxed font-medium text-brand/90">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FooterStorefront />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
