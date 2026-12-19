'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const WORDS = ['Fresh', 'Layered', 'Laban', 'Daily', 'Fresh', 'Layered', 'Laban', 'Daily'];

export function MarqueeBand() {
  const ref = useRef<HTMLElement>(null);
  const [shift, setShift] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - r.top) / Math.max(1, vh + r.height);
      setShift(Math.max(0, Math.min(1, p)) * 220);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-hidden="true"
      className="marquee-wrap overflow-hidden bg-paper py-10 font-display text-[clamp(4.5rem,13vw,12rem)] leading-[0.95] font-black uppercase select-none md:py-16"
    >
      {/* Row 1: Solid royal blue — continuous marquee + scroll-linked left shift */}
      <div style={{ transform: `translate3d(${-shift}px, 0, 0)` }} className="will-change-transform">
        <div className="flex w-max animate-marquee-left gap-[0.35em] text-brand">
          {[...WORDS, ...WORDS].map((word, i) => (
            <span key={`solid-${i}`} className="flex items-center gap-[0.35em]">
              {word}
              <Image
                src="/svg/marquee-star.svg"
                alt=""
                width={100}
                height={100}
                className="inline-block size-[0.7em] shrink-0"
              />
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Outlined stroke — continuous marquee + scroll-linked right shift */}
      <div
        style={{ transform: `translate3d(${shift - 180}px, 0, 0)` }}
        className="mt-1 will-change-transform"
      >
        <div className="flex w-max animate-marquee-right gap-[0.35em] text-outline [--stroke:var(--color-brand)]">
          {[...WORDS, ...WORDS].map((word, i) => (
            <span key={`outline-${i}`} className="flex items-center gap-[0.35em]">
              {word}
              <Image
                src="/svg/marquee-star.svg"
                alt=""
                width={100}
                height={100}
                className="inline-block size-[0.7em] shrink-0"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
