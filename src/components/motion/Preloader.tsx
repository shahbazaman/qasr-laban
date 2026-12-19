'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';

/**
 * Pure WHITE curved-wave logo preloader matching the live recording (4s-6s frames):
 * White full-screen curtain + centered blue Feel Laban emblem -> lifts upward with a curved bottom wave.
 */
export function Preloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<'hidden' | 'show' | 'exit'>('hidden');

  useEffect(() => {
    if (pathname === '/connect') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (sessionStorage.getItem('fl_intro_played') === '1') return;

    sessionStorage.setItem('fl_intro_played', '1');
    const showId = window.requestAnimationFrame(() => setPhase('show'));
    const exitTimer = window.setTimeout(() => setPhase('exit'), 650);
    const hideTimer = window.setTimeout(() => setPhase('hidden'), 1550);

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
      className={`pointer-events-none fixed inset-0 z-[110] flex flex-col items-center justify-center bg-white text-brand transition-transform duration-[850ms] ease-[var(--ease-out-expo)] ${
        phase === 'exit' ? '-translate-y-[115%]' : 'translate-y-0'
      }`}
    >
      <div
        className={`flex flex-col items-center gap-3 transition-all duration-500 ease-[var(--ease-out-expo)] ${
          phase === 'exit' ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="rounded-3xl bg-white p-4 shadow-[0_14px_40px_-16px_rgba(1,93,230,0.22)] ring-1 ring-brand/10">
          <BrandLogo variant="blue" size="lg" />
        </div>
      </div>

      {/* Curved bottom wave matching the live 6s frame */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute right-0 -bottom-[118px] left-0 h-[120px] w-full fill-white"
      >
        <path d="M0,0 L1440,0 L1440,18 Q720,140 0,18 Z" />
      </svg>
    </div>
  );
}
