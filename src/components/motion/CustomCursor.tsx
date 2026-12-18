'use client';

import { useEffect, useState } from 'react';

/**
 * Exact custom cursor bubble matching 12m5be1-gllsk.css:
 * 12px cobalt ring dot -> 44px ring on interactive hover -> 84px white labeled bubble on [data-cursor].
 */
export function CustomCursor() {
  const [state, setState] = useState<{
    enabled: boolean;
    visible: boolean;
    hover: boolean;
    label: string | null;
    x: number;
    y: number;
  }>({ enabled: false, visible: false, hover: false, label: null, x: -100, y: -100 });

  useEffect(() => {
    const canHover = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    const rafId = window.requestAnimationFrame(() =>
      setState((prev) => ({ ...prev, enabled: true }))
    );

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const cursorHost = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, select, textarea');
      setState({
        enabled: true,
        visible: true,
        hover: Boolean(interactive),
        label: cursorHost?.getAttribute('data-cursor') || null,
        x: e.clientX,
        y: e.clientY,
      });
    };

    const onLeave = () => setState((prev) => ({ ...prev, visible: false, label: null }));

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!state.enabled) return null;

  const sizeClass = state.label
    ? 'h-[84px] w-[84px] bg-white border-brand'
    : state.hover
      ? 'h-[44px] w-[44px] bg-transparent border-brand shadow-[0_0_0_1.5px_#fff]'
      : 'h-3 w-3 bg-transparent border-brand';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block"
      style={{
        transform: `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%)`,
      }}
    >
      <div
        className={`flex items-center justify-center rounded-full border-[1.5px] transition-[width,height,opacity,background-color,border-color] duration-500 ease-[var(--ease-out-expo)] ${sizeClass} ${
          state.visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span
          className={`text-[12px] font-bold tracking-[0.08em] text-brand uppercase transition-[opacity,scale] duration-300 ease-[var(--ease-out-expo)] ${
            state.label ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          {state.label}
        </span>
      </div>
    </div>
  );
}
