'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';

/**
 * Exact scroll-driven background wipe ported from the live site's bundle:
 * clipPath: inset(10% 4% 0% 4% round 48px) -> inset(0% 0% 0% 0% round 0px)
 * Scrubbed smoothly between "top bottom" (0) and "top top" (1).
 */
export function ColorWipe({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.clipPath = 'inset(0% 0% 0% 0% round 0px)';
      return;
    }

    let raf = 0;
    let currentP = 0;
    let targetP = 0;

    const applyClip = (p: number) => {
      const top = (1 - p) * 10;
      const side = (1 - p) * 4;
      const radius = (1 - p) * 48;
      el.style.clipPath = `inset(${top.toFixed(2)}% ${side.toFixed(2)}% 0% ${side.toFixed(2)}% round ${radius.toFixed(1)}px)`;
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.001) {
        currentP = targetP;
        applyClip(currentP);
        raf = 0;
        return;
      }
      // Subtle smoothing matching GSAP scrub: 0.8 feel
      currentP += diff * 0.16;
      applyClip(currentP);
      raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const parent = el.parentElement || el;
      const r = parent.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // start: "top bottom" (r.top === vh => 0), end: "top top" (r.top === 0 => 1)
      targetP = Math.max(0, Math.min(1, (vh - r.top) / vh));
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    onScroll();
    currentP = targetP;
    applyClip(currentP);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10 will-change-[clip-path]', className)}
      style={{ clipPath: 'inset(10% 4% 0% 4% round 48px)' }}
    />
  );
}
