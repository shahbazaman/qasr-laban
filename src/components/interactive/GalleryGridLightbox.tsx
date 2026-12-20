'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ArtPlate, type PlateMood } from '@/components/ui/ArtPlate';

interface LookbookPlate {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  mood: PlateMood;
}

const PLATES: LookbookPlate[] = [
  { id: 'l1', index: 'PLATE 01', title: 'Saffron & Mango Muhallabia', subtitle: 'Chilled golden custard layered with mango compote.', mood: 'saffron' },
  { id: 'l2', index: 'PLATE 02', title: 'Fazea Ganache Pour', subtitle: 'Milk-soaked dark cocoa sponge finished warm.', mood: 'cocoa' },
  { id: 'l3', index: 'PLATE 03', title: 'Pistachio Koshari Crunch', subtitle: 'Toasted kunafa threads and aromatic green butter.', mood: 'pistachio' },
  { id: 'l4', index: 'PLATE 04', title: 'Layalee Velvet Box', subtitle: 'Mascarpone cloud with crimson velvet crumbs.', mood: 'velvet' },
  { id: 'l5', index: 'PLATE 05', title: 'Caramel Biscuit Shake', subtitle: 'Extra-thick cold-spun caramel with spiced crunch.', mood: 'caramel' },
  { id: 'l6', index: 'PLATE 06', title: 'Kondotty After Midnight', subtitle: 'Soft amber light and chilled takeaway boxes.', mood: 'obsidian' },
  { id: 'l7', index: 'PLATE 07', title: 'Creme De La Creme', subtitle: 'Pistachio cream dressed with macerated berries.', mood: 'pistachio' },
  { id: 'l8', index: 'PLATE 08', title: 'Classic Milk Study', subtitle: 'The slow-steeped base behind every layered bowl.', mood: 'cream' },
  { id: 'l9', index: 'PLATE 09', title: 'Golden Saffron Reserve', subtitle: 'Steeped overnight in small kitchen batches.', mood: 'saffron' },
];

export function GalleryGridLightbox() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const total = PLATES.length;

  const openAt = (idx: number, el: HTMLButtonElement) => {
    lastTriggerRef.current = el;
    setActiveIdx(idx);
  };

  const close = () => {
    setActiveIdx(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
  };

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

  const current = activeIdx !== null ? PLATES[activeIdx] : null;

  return (
    <section className="bg-alabaster py-16 text-espresso md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLATES.map((plate, idx) => (
            <button
              key={plate.id}
              type="button"
              onClick={(e) => openAt(idx, e.currentTarget)}
              className="group border border-espresso/14 bg-ivory p-3 text-left transition-all duration-300 hover:border-bronze"
            >
              <ArtPlate
                mood={plate.mood}
                variant={idx % 3 === 1 ? 'arch' : 'rect'}
                indexLabel={plate.index}
                title={plate.title}
                subtitle={plate.subtitle}
                className="aspect-[4/5] w-full transition-transform duration-700 ease-[var(--ease-palace)] group-hover:scale-[1.015]"
              />
            </button>
          ))}
        </div>

        <p className="mt-10 text-center font-mono text-[11px] tracking-[0.16em] text-umber uppercase">
          {total} Editorial Study Plates · Replace slots via ASSETS_TODO.md
        </p>
      </div>

      {current &&
        activeIdx !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Lookbook viewer"
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-obsidian/96 p-5 text-[#f5f0e6] backdrop-blur-md md:p-8"
          >
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx - 1 + total) % total)}
                aria-label="Previous plate"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#f5f0e6]/25 text-[#f5f0e6] transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % total)}
                aria-label="Next plate"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#f5f0e6]/25 text-[#f5f0e6] transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center bg-gold text-obsidian"
              >
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto my-4 w-full max-w-[460px]">
              <ArtPlate
                mood={current.mood}
                variant="arch"
                indexLabel={current.index}
                title={current.title}
                subtitle={current.subtitle}
                className="aspect-[4/5] w-full"
              />
            </div>

            <div className="mx-auto flex w-full max-w-[960px] items-center justify-between border-t border-[#f5f0e6]/16 pt-4">
              <p className="text-sm text-linen">{current.subtitle}</p>
              <p className="font-mono text-[12px] tracking-[0.14em] text-gold tabular-nums">
                {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
