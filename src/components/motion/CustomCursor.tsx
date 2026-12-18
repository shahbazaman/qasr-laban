'use client';

import { useEffect, useState } from 'react';

/**
 * Subtle floating pill cursor bubble active only on fine-pointer desktops
 * and disabled automatically when prefers-reduced-motion is enabled.
 * Add `data-cursor="VIEW"` on any interactive surface to display a label.
 */
export function CustomCursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const rafId = window.requestAnimationFrame(() => setEnabled(true));

    const onMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const hit = target?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(hit?.getAttribute('data-cursor') || null);
    };

    const onLeave = () => setLabel(null);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled || !label) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] hidden items-center justify-center rounded-full border border-brand/25 bg-white px-4 py-1.5 text-[12px] font-bold tracking-[0.08em] text-brand uppercase shadow-lg lg:flex"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y - 38}px, 0) translate(-50%, -50%)`,
      }}
    >
      {label}
    </div>
  );
}
