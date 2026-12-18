'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FEATURED_PRODUCTS } from '@/data/products';
import { PillButton } from '@/components/ui/PillButton';
import { StarburstIcon } from '@/components/ui/StarburstIcon';

export function ProductsCarousel() {
  const [index, setIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const total = FEATURED_PRODUCTS.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const getOffset = (i: number) => {
    let diff = i - index;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section
      className="on-blue relative overflow-hidden rounded-t-[36px] bg-brand pt-20 pb-20 text-white md:rounded-t-[48px] md:pt-24 md:pb-24"
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Signature products showcase"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2
            className="font-display-cond max-w-2xl leading-[1.02] text-white"
            style={{ fontSize: 'clamp(2.75rem, 6.25vw, 5rem)' }}
          >
            Fresh Discoveries.
            <br />
            Proven Favourites.
          </h2>
          <PillButton href="/products" variant="white">
            Explore Full Menu
          </PillButton>
        </div>
      </div>

      {/* Arc-tilted 3-card stage */}
      <div
        className="relative mx-auto mt-14 flex h-[430px] max-w-[1440px] touch-pan-y items-center justify-center overflow-hidden sm:h-[490px] md:h-[540px]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        data-cursor="DRAG"
      >
        {FEATURED_PRODUCTS.map((item, i) => {
          const offset = getOffset(i);
          const isCenter = offset === 0;
          const rotateDeg = offset * 18;
          const translateX = offset * 112;
          const translateY = Math.abs(offset) * 44;
          const scale = isCenter ? 1 : 0.84;

          return (
            <article
              key={item.id}
              aria-hidden={!isCenter}
              onClick={() => {
                if (offset === -1) prev();
                if (offset === 1) next();
              }}
              className="absolute w-[280px] cursor-pointer overflow-hidden rounded-[28px] border-2 border-white/25 bg-white text-brand shadow-2xl transition-all duration-700 ease-[var(--ease-out-expo)] sm:w-[340px] md:w-[380px]"
              style={{
                transform: `translate3d(${translateX}%, ${translateY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                zIndex: isCenter ? 20 : 10,
                opacity: Math.abs(offset) > 1 ? 0 : isCenter ? 1 : 0.78,
              }}
            >
              <div className="relative aspect-square w-full bg-brand-soft">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 280px, 380px"
                  className="object-cover"
                  draggable={false}
                />
              </div>
              <div className="px-6 py-5 text-center">
                <p className="text-[11px] font-bold tracking-[0.14em] text-brand/70 uppercase">
                  {item.category}
                </p>
                <h3 className="font-display-cond mt-1 text-3xl text-brand">{item.name}</h3>
              </div>
            </article>
          );
        })}
      </div>

      {/* Starburst arrow controls + live announcement */}
      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous product"
          className="group relative inline-flex h-14 w-14 items-center justify-center text-white transition-transform active:scale-95"
        >
          <StarburstIcon
            size={56}
            className="animate-star-ccw text-white transition-transform group-hover:scale-105"
          />
          <ChevronLeft className="absolute h-6 w-6 text-brand" strokeWidth={3} aria-hidden="true" />
        </button>

        <span className="text-xs font-bold tracking-[0.16em] text-white/90 tabular-nums" aria-live="polite">
          0{index + 1} / 0{total}
        </span>

        <button
          type="button"
          onClick={next}
          aria-label="Next product"
          className="group relative inline-flex h-14 w-14 items-center justify-center text-white transition-transform active:scale-95"
        >
          <StarburstIcon
            size={56}
            className="animate-star-cw text-white transition-transform group-hover:scale-105"
          />
          <ChevronRight className="absolute h-6 w-6 text-brand" strokeWidth={3} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
