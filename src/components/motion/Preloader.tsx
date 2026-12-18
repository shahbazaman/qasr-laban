'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SITE } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';

/**
 * SVG wave intro preloader matching the live site's boot curtain.
 * Runs once per session on `/`, respects prefers-reduced-motion, skipped on `/connect`.
 */
export function Preloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<'hidden' | 'show' | 'exit'>('hidden');

  useEffect(() => {
    if (pathname === '/connect' || pathname !== '/') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('laban_intro_done') === '1') return;

    sessionStorage.setItem('laban_intro_done', '1');
    const showId = window.requestAnimationFrame(() => setPhase('show'));
    const exitTimer = window.setTimeout(() => setPhase('exit'), 620);
    const hideTimer = window.setTimeout(() => setPhase('hidden'), 1480);

    return () => {
      window.cancelAnimationFrame(showId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (phase === 'hidden') return null;

  return (
    <div
      data-preloader
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center bg-brand text-white ${
        phase === 'exit' ? 'animate-preloader-exit' : ''
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <BrandLogo variant="white" size="lg" />
        <p className="font-display text-5xl font-black tracking-[0.04em] uppercase sm:text-6xl">
          {SITE.name}
        </p>
      </div>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute right-0 -bottom-24 left-0 h-28 w-full fill-brand"
      >
        <path d="M0,0 L1440,0 L1440,40 Q720,145 0,40 Z" />
      </svg>
    </div>
  );
}
