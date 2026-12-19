'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FEATURED_STORES } from '@/data/stores';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';

export function LocationsPreview() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="locations" className="overflow-x-clip bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <SplitHeading
            as="h2"
            lines={[['OUR', 'LOCATIONS']]}
            srOnlyText="OUR LOCATIONS"
            className="font-display text-[clamp(2.75rem,6.25vw,5rem)] leading-[1.05] font-black text-brand uppercase"
          />
          <PillButton href="/stores" variant="blue" className="w-[190px]">
            View All Locations
          </PillButton>
        </div>

        <ul className="relative mt-8">
          {/* Sliding active highlight card */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[120px] rounded-3xl border border-line bg-mist shadow-[0_14px_38px_-18px_rgba(1,93,230,0.22)] transition-transform duration-500 ease-[var(--ease-out-expo)]"
            style={{ transform: `translateY(${activeIdx * 120}px)` }}
          />

          {FEATURED_STORES.map((store, idx) => {
            const isActive = idx === activeIdx;
            return (
              <li key={store.id}>
                <a
                  href={store.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={`group relative flex h-[120px] items-center border-b px-4 transition-colors duration-300 focus-visible:rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand sm:px-6 lg:pr-[22px] ${
                    isActive || idx === activeIdx - 1 ? 'border-transparent' : 'border-line-soft'
                  }`}
                >
                  <span className="relative w-9 shrink-0 font-display text-[14px] font-bold text-slate sm:w-12 sm:text-[16px]">
                    {store.number}
                  </span>

                  <span className="relative flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <span
                      className={`relative truncate font-display text-[clamp(1.75rem,4.4vw,3.5rem)] leading-none font-black uppercase transition-[translate,color] duration-500 ease-[var(--ease-out-expo)] lg:ml-[9px] ${
                        isActive ? 'translate-x-2 text-brand sm:translate-x-3' : 'text-ink'
                      }`}
                    >
                      {store.name}
                    </span>
                    <span className="relative text-[13px] font-medium text-muted sm:ml-auto sm:text-right sm:text-[18px]">
                      {store.city}
                      <span className="mt-0.5 block text-[12px] font-normal text-muted/80 sm:text-[13px]">
                        {store.hours}
                      </span>
                    </span>
                  </span>

                  <span className="sr-only">(opens Google Maps in a new tab)</span>

                  <span className="relative ml-3 grid size-9 shrink-0 place-items-center sm:ml-12 sm:scale-125 lg:scale-150">
                    {isActive ? (
                      <>
                        <Image
                          src="/svg/star-36-blue.svg"
                          alt=""
                          width={36}
                          height={36}
                          className="absolute size-9 motion-safe:animate-star-cw"
                        />
                        <Image
                          src="/svg/arrow-36-white.svg"
                          alt=""
                          width={11}
                          height={10}
                          className="relative"
                        />
                      </>
                    ) : (
                      <>
                        <Image
                          src="/svg/star-36-light.svg"
                          alt=""
                          width={31}
                          height={31}
                          className="absolute size-[31px]"
                        />
                        <Image
                          src="/svg/arrow-36-blue.svg"
                          alt=""
                          width={11}
                          height={10}
                          className="relative"
                        />
                      </>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
