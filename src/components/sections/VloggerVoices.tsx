'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '@/data/reviews';

/**
 * Editorial Malabar food vlogger & guest quote wall with interactive featured switcher.
 */
export function VloggerVoices() {
  const [activeIdx, setActiveIdx] = useState(0);
  const featured = REVIEWS[activeIdx] ?? REVIEWS[0];

  return (
    <section className="border-b border-espresso/12 bg-alabaster py-20 text-espresso md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-bronze uppercase">
              Malappuram &amp; Kozhikode Voices
            </p>
            <h2 className="font-display-serif mt-3 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-normal">
              Notes from <em className="text-bronze italic">local food tables.</em>
            </h2>
          </div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-umber uppercase">
            {String(activeIdx + 1).padStart(2, '0')} / {String(REVIEWS.length).padStart(2, '0')}
          </p>
        </div>

        {/* Featured spotlight quote */}
        <div className="border border-espresso/14 bg-ivory p-8 md:p-12">
          <div className="flex items-center gap-1 text-bronze" aria-label="5 out of 5 stars">
            {Array.from({ length: featured.rating }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="font-display-serif mt-5 max-w-4xl text-[clamp(1.7rem,3.2vw,2.75rem)] leading-[1.22] text-espresso italic">
            “{featured.quote}”
          </blockquote>
          <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-bronze uppercase">
            — {featured.author}
          </p>
        </div>

        {/* Interactive vlogger selector grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`border p-5 text-left transition-all duration-300 ease-[var(--ease-palace)] ${
                  active
                    ? 'border-espresso bg-espresso text-[#f5f0e6]'
                    : 'border-espresso/14 bg-ivory text-espresso hover:border-bronze'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display-serif text-[21px] leading-tight">
                    {review.author}
                  </span>
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] ${
                      active ? 'text-gold' : 'text-bronze'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <p
                  className={`mt-2 line-clamp-2 text-[13px] leading-relaxed ${
                    active ? 'text-linen' : 'text-umber'
                  }`}
                >
                  {review.quote}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
