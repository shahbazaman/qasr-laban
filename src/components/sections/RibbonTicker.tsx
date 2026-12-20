'use client';

import { useEffect, useState } from 'react';

const PHRASES = [
  'Chilled Milk Puddings',
  'Egyptian-Inspired Layers',
  'Open Past Midnight',
  'Dine-In · Takeaway',
  'Swiggy & Zomato',
  'Kondotty to Kochi',
];

/** Subtle scroll-velocity hairline ticker in italic serif & gold diamonds. */
export function RibbonTicker() {
  const [shift, setShift] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => setShift(window.scrollY * 0.12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = [...PHRASES, ...PHRASES, ...PHRASES];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-espresso/12 bg-alabaster py-4 text-espresso"
    >
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
        style={{ transform: `translate3d(-${shift % 680}px, 0, 0)` }}
      >
        {items.map((phrase, idx) => (
          <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-8">
            <span className="font-display-serif text-[20px] italic md:text-[24px]">{phrase}</span>
            <span className="text-[10px] text-bronze">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
