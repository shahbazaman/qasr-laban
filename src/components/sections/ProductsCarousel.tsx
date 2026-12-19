'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FEATURED_PRODUCTS } from '@/data/products';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';

const WHEEL_RADIUS = 1080; // virtual circle radius (px) below the top of the cards
const ANGLE_STEP = 27; // degrees between neighboring cards on the circle

export function ProductsCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerStartX = useRef<number | null>(null);

  // Continuous unbounded step so cards ALWAYS travel forward/back along the circle
  // (4 -> 3 -> 2 -> 1 -> disappears) with zero modulo teleport glitch.
  const [wheelStep, setWheelStep] = useState(0);

  // 0 = rounded inset blue card entering from bottom, 1 = full-bleed 0px edge gap
  const [expandProgress, setExpandProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setExpandProgress(1));
      return () => window.cancelAnimationFrame(id);
    }

    let raf = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts expanding as soon as top enters bottom of screen, reaches 0 gap cleanly before center
      const start = vh * 0.96;
      const end = vh * 0.16;
      const raw = (start - r.top) / Math.max(1, start - end);
      setExpandProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const total = FEATURED_PRODUCTS.length;
  const activeMod = ((wheelStep % total) + total) % total;
  const activeProduct = FEATURED_PRODUCTS[activeMod];

  const prev = () => setWheelStep((s) => s - 1);
  const next = () => setWheelStep((s) => s + 1);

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

  // Build 7 persistent circular slots around wheelStep (-3..+3)
  const slots = Array.from({ length: 7 }, (_, idx) => wheelStep - 3 + idx);

  // Smooth scroll-linked inset & border radius (margin gap -> 0)
  const sideGapPct = (1 - expandProgress) * 5.6; // shrinks from ~5.6% each side -> 0%
  const topRadius = (1 - expandProgress) * 36; // shrinks from 36px -> 0px

  return (
    <section
      id="products"
      ref={sectionRef}
      className="on-blue relative isolate overflow-hidden bg-paper py-16 md:py-24"
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Featured products showcase"
    >
      {/* Expanding electric-blue background layer (starts inset & rounded, becomes 0 gap full-bleed) */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 -z-10 bg-brand will-change-[left,right,border-radius]"
        style={{
          left: `${sideGapPct}%`,
          right: `${sideGapPct}%`,
          borderTopLeftRadius: `${topRadius}px`,
          borderTopRightRadius: `${topRadius}px`,
          borderBottomLeftRadius: `${topRadius}px`,
          borderBottomRightRadius: `${topRadius}px`,
        }}
      />

      {/* Section header */}
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-start justify-between gap-6 px-8 md:px-14 lg:px-[72px]">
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

      {/* TRUE circular Ferris-wheel carousel stage (only top 3 visible; 4->3->2->1->disappear) */}
      <div
        className="relative mx-auto mt-[44px] h-[340px] w-full touch-pan-y overflow-hidden sm:h-[440px] lg:h-[520px]"
        aria-label="Featured products"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        data-cursor="DRAG"
      >
        <p className="sr-only" aria-live="polite">
          {activeProduct?.name}
        </p>

        <div className="absolute inset-0">
          <div className="absolute top-2 left-1/2 h-[500px] w-[1280px] origin-top -translate-x-1/2 scale-[0.58] sm:scale-[0.8] lg:scale-100">
            {slots.map((slot) => {
              const offset = slot - wheelStep; // -3 .. +3
              const angle = offset * ANGLE_STEP; // exact angle on circle
              const productIndex = ((slot % total) + total) % total;
              const item = FEATURED_PRODUCTS[productIndex];
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 1;
              const isEdgeTransition = Math.abs(offset) === 2;

              return (
                <button
                  key={slot}
                  type="button"
                  aria-label={item.name}
                  aria-hidden={Math.abs(offset) > 1}
                  tabIndex={isCenter ? 0 : -1}
                  onClick={() => {
                    if (offset > 0) setWheelStep((s) => s + 1);
                    if (offset < 0) setWheelStep((s) => s - 1);
                  }}
                  className="group absolute top-0 left-1/2 -ml-[180px] flex w-[360px] flex-col items-center bg-transparent transition-[transform,opacity] duration-[850ms] ease-[var(--ease-out-expo)] will-change-transform focus-visible:outline-white"
                  style={{
                    transformOrigin: `50% ${WHEEL_RADIUS}px`,
                    transform: `rotate(${angle}deg)`,
                    zIndex: isCenter ? 10 : isVisible ? 5 : 1,
                    opacity: isVisible ? 1 : isEdgeTransition ? 0.5 : 0,
                    pointerEvents: Math.abs(offset) <= 1 ? 'auto' : 'none',
                  }}
                >
                  <div
                    className={`relative aspect-[571/630] w-full transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                      isCenter ? 'scale-100 group-hover:scale-[1.04]' : 'scale-[0.93]'
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="360px"
                      className="object-contain drop-shadow-[0_32px_48px_rgba(0,18,68,0.34)]"
                      draggable={false}
                      priority={isCenter}
                    />
                  </div>
                  <span className="mt-2 block font-display text-[36px] leading-none font-black tracking-[0.02em] text-white uppercase">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Twin spinning white starburst arrow buttons directly below center card */}
      <div className="relative z-20 mt-2 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous product"
          className="group relative grid size-[56px] place-items-center transition-[scale] duration-300 ease-[var(--ease-out-expo)] hover:scale-110 active:scale-95"
        >
          <span className="relative grid size-[56px] shrink-0 -scale-x-100 place-items-center">
            <Image
              src="/svg/star-60-white.svg"
              alt=""
              width={56}
              height={56}
              className="absolute inset-0 size-[56px] motion-safe:animate-star-ccw"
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
          className="group relative grid size-[56px] place-items-center transition-[scale] duration-300 ease-[var(--ease-out-expo)] hover:scale-110 active:scale-95"
        >
          <span className="relative grid size-[56px] shrink-0 place-items-center">
            <Image
              src="/svg/star-60-white.svg"
              alt=""
              width={56}
              height={56}
              className="absolute inset-0 size-[56px] motion-safe:animate-star-ccw"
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
