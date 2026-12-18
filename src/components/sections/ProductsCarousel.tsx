'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { FEATURED_PRODUCTS } from '@/data/products';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';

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

  const activeProduct = FEATURED_PRODUCTS[index];

  return (
    <section
      id="products"
      className="on-blue relative isolate overflow-hidden py-16 md:py-24"
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Featured products showcase"
    >
      <div className="absolute inset-0 -z-10 bg-brand" />

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-start justify-between gap-6 px-5 md:px-10 lg:px-[72px]">
        <SplitHeading
          as="h2"
          lines={[
            ['FRESH', 'DISCOVERIES.'],
            ['PROVEN', 'FAVOURITES.'],
          ]}
          srOnlyText="FRESH DISCOVERIES. PROVEN FAVOURITES."
          className="font-display text-[clamp(2.75rem,6.25vw,5rem)] leading-[1.05] font-black text-cream uppercase"
        />
        <div className="lg:mr-px">
          <PillButton href="/products" variant="white" className="w-[173px]">
            Explore Full Menu
          </PillButton>
        </div>
      </div>

      {/* Exact scaled 1280px arc stage */}
      <div
        className="relative mt-[50px] h-[290px] touch-pan-y sm:h-[400px] lg:h-[510px]"
        aria-label="Featured products"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        data-cursor="DRAG"
      >
        <p className="sr-only" aria-live="polite">
          {activeProduct?.name}
        </p>

        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 flex h-[500px] w-[1280px] origin-top -translate-x-1/2 scale-[0.58] items-center justify-center sm:scale-[0.78] lg:scale-100">
            {FEATURED_PRODUCTS.map((item, i) => {
              const offset = getOffset(i);
              const isCenter = offset === 0;
              const rotateDeg = offset * 18;
              const translateX = offset * 430;
              const translateY = Math.abs(offset) * 86;
              const scale = isCenter ? 1 : 0.88;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (offset === -1) prev();
                    if (offset === 1) next();
                  }}
                  aria-label={item.name}
                  className="absolute w-[390px] overflow-hidden rounded-[36px] bg-transparent transition-all duration-700 ease-[var(--ease-out-expo)] focus-visible:outline-white"
                  style={{
                    transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                    zIndex: isCenter ? 10 : 0,
                    opacity: Math.abs(offset) > 1 ? 0 : isCenter ? 1 : 0.9,
                  }}
                >
                  <div className="relative aspect-[571/688] w-full">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="390px"
                      className="object-contain drop-shadow-[0_30px_50px_rgba(0,22,74,0.3)]"
                      draggable={false}
                      priority={isCenter}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Starburst arrow buttons verbatim */}
      <div className="relative z-20 mt-4 flex items-center justify-center gap-6 lg:mt-2">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous product"
          className="group relative grid size-[60px] place-items-center transition-[scale] duration-300 ease-[var(--ease-out-expo)] hover:scale-110 active:scale-95"
        >
          <span className="relative grid size-[60px] shrink-0 -scale-x-100 place-items-center">
            <Image
              src="/svg/star-60-white.svg"
              alt=""
              width={60}
              height={60}
              className="absolute inset-0 size-[60px] motion-safe:animate-star-ccw"
            />
            <Image
              src="/svg/arrow-60-blue.svg"
              alt=""
              width={14}
              height={14}
              className="relative size-3.5"
            />
          </span>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next product"
          className="group relative grid size-[60px] place-items-center transition-[scale] duration-300 ease-[var(--ease-out-expo)] hover:scale-110 active:scale-95"
        >
          <span className="relative grid size-[60px] shrink-0 place-items-center">
            <Image
              src="/svg/star-60-white.svg"
              alt=""
              width={60}
              height={60}
              className="absolute inset-0 size-[60px] motion-safe:animate-star-ccw"
            />
            <Image
              src="/svg/arrow-60-blue.svg"
              alt=""
              width={14}
              height={14}
              className="relative size-3.5"
            />
          </span>
        </button>
      </div>
    </section>
  );
}
