'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_STORES } from '@/data/stores';
import { PillButton } from '@/components/ui/PillButton';
import { StarburstArrow } from '@/components/ui/StarburstIcon';
import { RevealBlock } from '@/components/motion/RevealBlock';

export function LocationsPreview() {
  const [activeId, setActiveId] = useState<string>(FEATURED_STORES[0]?.id ?? '');

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2
            className="font-display-cond leading-[1.02] text-brand"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)' }}
          >
            Our Locations
          </h2>
          <PillButton href="/stores" variant="blue">
            View All Locations
          </PillButton>
        </div>

        <RevealBlock className="mt-10">
          <ul className="divide-y divide-brand/20">
            {FEATURED_STORES.map((store) => {
              const isActive = activeId === store.id;
              return (
                <li key={store.id}>
                  <a
                    href={store.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActiveId(store.id)}
                    onFocus={() => setActiveId(store.id)}
                    className={`group flex flex-col justify-between gap-4 rounded-2xl border px-5 py-6 transition-all duration-300 sm:flex-row sm:items-center md:px-7 md:py-7 ${
                      isActive
                        ? 'border-brand bg-brand-soft/45'
                        : 'border-transparent hover:border-brand/40'
                    }`}
                  >
                    <div className="flex items-baseline gap-5 md:gap-8">
                      <span className="font-display-cond text-2xl text-brand/60 tabular-nums md:text-3xl">
                        {store.number}
                      </span>
                      <div>
                        <h3 className="font-display-cond text-3xl leading-none text-brand md:text-[42px]">
                          {store.city}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-brand/75">
                          {store.name} · {store.state}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-3">
                      <span className="hidden text-xs font-bold tracking-[0.1em] text-brand/75 uppercase sm:inline">
                        Directions
                      </span>
                      {isActive ? (
                        <StarburstArrow variant="onWhite" size={38} />
                      ) : (
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand/25 text-brand">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </RevealBlock>
      </div>
    </section>
  );
}
