'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/data/site';
import { AtelierButton } from '@/components/ui/AtelierButton';
import { EditorialReveal } from '@/components/motion/EditorialReveal';

const CHAPTERS = [
  {
    num: '01',
    label: 'Steep & Chill',
    title: 'A quiet, slow-set milk base',
    body: 'Inspired by Egyptian laban houses, every dessert begins with cold-conditioned milk creams — lightly sweetened so the dairy aroma leads every spoonful.',
  },
  {
    num: '02',
    label: 'Layer by Hand',
    title: 'Contrast in every vertical scoop',
    body: 'Crisp kunafa threads, roasted pistachio butter, soaked cocoa sponge, and ripe mango compote are composed to order inside neat takeaway bowls and cakes.',
  },
  {
    num: '03',
    label: 'Serve Past Midnight',
    title: 'Built for late-night gatherings',
    body: 'Across 30+ outlets in Kerala and Tamil Nadu — from Kondotty Bypass to Kochi, Thrissur, and Thiruvananthapuram — counters stay welcoming well past dinner.',
  },
];

/**
 * ORIGINAL SECTION: Scroll-linked vertical Craft Timeline with live gold hairline progress rule.
 */
export function CraftTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setLineProgress(1));
      return () => window.cancelAnimationFrame(id);
    }
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.72 - rect.top) / Math.max(1, rect.height * 0.65);
      setLineProgress(Math.max(0, Math.min(1, raw)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="bg-alabaster py-20 text-espresso md:py-28"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        {/* Left editorial intro */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-[11px] tracking-[0.22em] text-bronze uppercase">
            Chapter I · The House Story
          </p>
          <h2 className="font-display-serif mt-4 text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.02] font-normal text-espresso">
            Rooted in Cairo. <em className="text-bronze italic">Poured nightly</em> in Kerala.
          </h2>
          <p className="mt-6 text-[16px] leading-[1.72] text-umber">
            <a
              href={SITE.instagramReelsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-espresso underline decoration-bronze/45 underline-offset-4 transition-colors hover:text-bronze"
            >
              Qasr Laban
            </a>{' '}
            is an Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil Nadu,
            reachable via their central helpline at{' '}
            <a
              href={SITE.phoneHref}
              className="font-medium text-espresso underline decoration-bronze/45 underline-offset-4 transition-colors hover:text-bronze"
            >
              {SITE.phoneDisplay}
            </a>{' '}
            and online on{' '}
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-espresso underline decoration-bronze/45 underline-offset-4 transition-colors hover:text-bronze"
            >
              Qasr Laban Official Instagram
            </a>
            . Known for creamy milk puddings and viral Middle Eastern treats, the brand offers
            dine-in, takeaway, and delivery through Swiggy and Zomato.
          </p>
          <div className="mt-8">
            <AtelierButton href="/about-us" tone="link-light">
              Read the full story
            </AtelierButton>
          </div>
        </div>

        {/* Right scroll-linked vertical timeline */}
        <div className="relative pl-10 lg:col-span-7 lg:pl-14">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-espresso/15"
          />
          <div
            aria-hidden="true"
            className="absolute top-2 left-3 w-[1.5px] origin-top bg-bronze transition-transform duration-150 will-change-transform"
            style={{
              height: 'calc(100% - 16px)',
              transform: `scaleY(${lineProgress})`,
            }}
          />

          <ol className="space-y-12 md:space-y-16">
            {CHAPTERS.map((chapter, idx) => (
              <li key={chapter.num} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[31px] flex h-3.5 w-3.5 rotate-45 items-center justify-center border transition-colors duration-300 lg:-left-[47px] ${
                    lineProgress >= idx * 0.32
                      ? 'border-bronze bg-bronze'
                      : 'border-espresso/30 bg-alabaster'
                  }`}
                />
                <EditorialReveal delayMs={idx * 70}>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-bronze uppercase">
                    {chapter.num} — {chapter.label}
                  </p>
                  <h3 className="font-display-serif mt-2 text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.1] text-espresso">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-umber md:text-[16px]">
                    {chapter.body}
                  </p>
                </EditorialReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
