'use client';

import { useEffect, useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { SITE } from '@/data/site';
import { AtelierButton } from '@/components/ui/AtelierButton';
import { ArtPlate } from '@/components/ui/ArtPlate';

/**
 * Asymmetric Obsidian split hero — completely original composition and arrival choreography.
 * Left: mixed-case Cormorant Garamond italic display headline + hairline reveal.
 * Right: arched Egyptian portrait plate with gentle scroll parallax & floating Kondotty hours card.
 */
export function PalaceHero() {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      const y = Math.min(600, window.scrollY);
      setParallaxY(y * 0.14);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-obsidian pt-28 pb-16 text-[#f5f0e6] md:pt-36 md:pb-24 lg:min-h-[92svh] lg:flex lg:items-center">
      {/* Subtle architectural background texture & hairline grid */}
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-[#f5f0e6]/6 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-gold/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <div className="animate-atelier-up flex items-center gap-4">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
              Kondotty · Kerala &amp; Tamil Nadu · 30+ Lounges
            </p>
          </div>

          <h1 className="font-display-serif mt-6 text-[clamp(3rem,7.2vw,6.2rem)] leading-[0.95] font-normal text-[#f5f0e6]">
            <span className="animate-atelier-clip block [animation-delay:80ms]">
              Chilled milk, layered
            </span>
            <span className="animate-atelier-clip block [animation-delay:200ms]">
              like <em className="text-gold italic">Cairo</em> at midnight.
            </span>
          </h1>

          <div
            className="animate-atelier-line mt-8 h-px w-full max-w-md bg-[#f5f0e6]/20 [animation-delay:320ms]"
            aria-hidden="true"
          />

          <p className="animate-atelier-up mt-7 max-w-xl text-[16px] leading-[1.7] text-linen [animation-delay:380ms] md:text-[18px]">
            Velvety milk puddings, soaked cocoa sponges, and cold-spun shakes crafted in the
            Egyptian tradition. Enjoy dine-in, takeaway, or order on Swiggy and Zomato across
            Kerala and Tamil Nadu.
          </p>

          <div className="animate-atelier-up mt-9 flex flex-wrap items-center gap-4 [animation-delay:480ms]">
            <AtelierButton href="/products" tone="gold">
              Explore the Menu
            </AtelierButton>
            <AtelierButton href="/stores" tone="ghost-dark">
              Find a Lounge
            </AtelierButton>
          </div>

          {/* Quiet index metrics strip */}
          <dl className="animate-atelier-up mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#f5f0e6]/14 pt-7 [animation-delay:560ms]">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-linen uppercase">
                Outlets
              </dt>
              <dd className="font-display-serif mt-1 text-[34px] leading-none text-gold md:text-[40px]">
                30+
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-linen uppercase">
                Districts
              </dt>
              <dd className="font-display-serif mt-1 text-[34px] leading-none text-[#f5f0e6] md:text-[40px]">
                11+
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-linen uppercase">
                Creations
              </dt>
              <dd className="font-display-serif mt-1 text-[34px] leading-none text-[#f5f0e6] md:text-[40px]">
                26
              </dd>
            </div>
          </dl>
        </div>

        {/* Right arched portrait centerpiece */}
        <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
          <div
            className="animate-atelier-arch relative w-full max-w-[390px] will-change-transform [animation-delay:220ms]"
            style={{ transform: `translateY(${-parallaxY}px)` }}
          >
            {/* Offset gold architectural arch hairline behind the plate */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -right-4 bottom-4 left-4 rounded-t-full border border-gold/30"
            />
            <ArtPlate
              mood="saffron"
              variant="arch"
              indexLabel="HOUSE SIGNATURE · NO. 01"
              title="Saffron & Mango Muhallabia"
              subtitle="Slow-steeped milk base layered beneath ripe mango compote."
              className="aspect-[4/5] w-full shadow-[0_32px_90px_-30px_rgba(0,0,0,0.8)]"
            />

            {/* Floating Kondotty flagship card */}
            <div className="absolute -bottom-5 -left-4 border border-gold/35 bg-obsidian-soft/95 p-4 backdrop-blur-md sm:-left-8 sm:p-5">
              <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
                <MapPin className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                <span>Flagship · Kondotty</span>
              </p>
              <p className="mt-1.5 flex items-center gap-2 font-mono text-[12px] text-[#f5f0e6]">
                <Clock className="h-3.5 w-3.5 text-linen" strokeWidth={1.5} aria-hidden="true" />
                <span>12:30 PM – 12:30 AM</span>
              </p>
              <a
                href={SITE.phoneHref}
                className="mt-2 block font-mono text-[11px] text-linen transition-colors hover:text-gold"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
