'use client';

import { useEffect, useRef, useState } from 'react';
import { HOME_STATS } from '@/data/pages';
import { ScrambleText } from '@/components/motion/ScrambleText';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

function RollingDigit({ target, active, delayMs }: { target: number; active: boolean; delayMs: number }) {
  return (
    <span className="relative inline-block h-[1em] w-[0.58em] overflow-hidden align-top" aria-hidden="true">
      <span
        className="absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-[1100ms] ease-[var(--ease-out-expo)]"
        style={{
          transform: active ? `translateY(-${target * 10}%)` : 'translateY(0%)',
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1em] leading-none">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export function StatsStrip() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setActive(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <h2 className="mb-6 text-center font-display text-[16px] font-bold tracking-[0.08em] text-brand uppercase sm:text-[18px] lg:text-[20px]">
          <ScrambleText text="A Growing Brand With A Clear Vision" durationMs={950} />
        </h2>

        <div className="overflow-hidden rounded-[28px] border border-line bg-mist">
          <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HOME_STATS.map((stat, sIdx) => {
              const chars = String(stat.value).split('').map(Number);
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center px-6 py-10 text-center lg:py-12"
                >
                  <dt className="order-2 mt-2 font-display text-[14px] font-bold tracking-[0.08em] text-brand uppercase">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-[clamp(3.5rem,6.4vw,5.125rem)] leading-none font-black text-brand tabular-nums">
                    <span className="inline-flex items-baseline">
                      <span className="sr-only">
                        {stat.value}
                        {stat.suffix}
                      </span>
                      {chars.map((digit, dIdx) => (
                        <RollingDigit
                          key={dIdx}
                          target={digit}
                          active={active}
                          delayMs={sIdx * 110 + dIdx * 70}
                        />
                      ))}
                      {stat.suffix && <span aria-hidden="true">{stat.suffix}</span>}
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
