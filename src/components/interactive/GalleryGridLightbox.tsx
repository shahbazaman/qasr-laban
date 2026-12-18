'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/gallery';

export function GalleryGridLightbox() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const total = GALLERY_ITEMS.length;

  const openAt = (idx: number, el: HTMLButtonElement) => {
    lastTriggerRef.current = el;
    setActiveIdx(idx);
  };

  const close = () => {
    setActiveIdx(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
  };

  const prev = () => setActiveIdx((i) => (i === null ? null : (i - 1 + total) % total));
  const next = () => setActiveIdx((i) => (i === null ? null : (i + 1) % total));

  useEffect(() => {
    if (activeIdx === null) return;
    document.body.classList.add('overflow-hidden');
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIdx(null);
        window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
      }
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i === null ? null : (i - 1 + total) % total));
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i === null ? null : (i + 1) % total));
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx, total]);

  const current = activeIdx !== null ? GALLERY_ITEMS[activeIdx] : null;

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => openAt(idx, e.currentTarget)}
              data-cursor="OPEN"
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-brand/20 bg-brand-soft text-left focus-visible:outline-offset-4"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#011c4f]/80 via-[#011c4f]/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-sm font-semibold text-white">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-10 text-center text-xs font-bold tracking-[0.14em] text-brand/60 uppercase">
          Showing {total} / {total} Moments · Click any photo to expand
        </p>
      </div>

      {/* Fullscreen royal-blue blurred Lightbox (portaled to body above sticky header) */}
      {current &&
        activeIdx !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-brand/94 p-5 text-white backdrop-blur-md md:p-8"
          >
            {/* Top bar */}
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-brand"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-brand"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand transition-transform hover:scale-105"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image center */}
            <div className="relative mx-auto my-4 flex h-[68vh] w-full max-w-[680px] items-center justify-center">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 768px) 92vw, 680px"
                className="rounded-3xl object-contain"
                priority
              />
            </div>

            {/* Bottom caption + counter */}
            <div className="mx-auto flex w-full max-w-[960px] flex-col items-start justify-between gap-2 border-t border-white/25 pt-4 sm:flex-row sm:items-center">
              <p className="text-sm font-medium text-white/95 md:text-base">{current.caption}</p>
              <p className="font-display-cond text-2xl tracking-[0.06em] text-white tabular-nums">
                {activeIdx + 1} / {total}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
