'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { DIFFERENTIATORS } from '@/data/pages';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { SplitHeading } from '@/components/motion/SplitHeading';

export function DifferentiatorsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollP, setScrollP] = useState(0.5);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh - r.top) / Math.max(1, vh + r.height);
      setScrollP(Math.max(0, Math.min(1, p)));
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

  const shift = (scrollP - 0.5) * 2; // -1 .. 1
  const [c1, c2, c3, c4] = DIFFERENTIATORS.items;

  const cardEl = (item: (typeof DIFFERENTIATORS.items)[number], extra = '') => (
    <article
      className={`group rounded-[28px] border border-line-soft bg-white p-7 shadow-[0_30px_60px_-24px_rgba(1,93,230,0.28)] transition-[border-color,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:border-brand hover:shadow-[0_34px_70px_-24px_rgba(1,93,230,0.38)] ${extra}`}
    >
      <span className="grid size-10 place-items-center rounded-full bg-brand font-display text-[15px] font-black text-white">
        {item.number}
      </span>
      <h3 className="mt-5 font-display text-[24px] leading-[1.2] font-extrabold text-brand uppercase">
        {item.title}
      </h3>
      <p className="mt-2.5 text-[15px] leading-[1.6] text-muted">{item.body}</p>
    </article>
  );

  return (
    <section
      id="craft"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-paper py-16 sm:py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] left-1/2 -z-10 size-[min(900px,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(1,93,230,0.08),transparent_65%)]"
      />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-[72px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="font-display text-[15px] font-bold tracking-[0.08em] text-brand uppercase sm:text-[18px] lg:text-[20px]">
            <ScrambleText text={DIFFERENTIATORS.eyebrow} />
          </p>
          <SplitHeading
            as="h2"
            lines={[
              ['ONE', 'FAMILIAR'],
              ['TASTE,', 'REIMAGINED'],
            ]}
            srOnlyText={DIFFERENTIATORS.heading}
            className="mt-3.5 font-display text-[clamp(2.5rem,9vw,5rem)] leading-[0.95] font-black text-brand uppercase"
          />
          <p className="mt-5 max-w-[564px] text-[15px] leading-[1.6] text-muted sm:text-[16px]">
            {DIFFERENTIATORS.subtitle}
          </p>
        </div>

        {/* Desktop scroll-parallax floating composition (frames 38s-46s) */}
        <div className="relative mt-12 flex flex-col items-center gap-6 sm:mt-14 md:gap-8 lg:mt-10 lg:block lg:h-[820px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[2%] right-[22%] hidden w-12 lg:block"
            style={{ transform: `translate3d(0, ${shift * -48}px, 0) rotate(${shift * 24}deg)` }}
          >
            <Image
              src="/svg/marquee-star.svg"
              alt=""
              width={48}
              height={48}
              className="size-12 text-brand/25"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[14%] bottom-[12%] hidden w-20 lg:block"
            style={{ transform: `translate3d(0, ${shift * 38}px, 0) rotate(${shift * -18}deg)` }}
          >
            <Image
              src="/svg/marquee-star.svg"
              alt=""
              width={80}
              height={80}
              className="size-20 text-brand/15"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[44%] left-[30%] hidden size-16 lg:block"
            style={{ transform: `translate3d(0, ${shift * -28}px, 0)` }}
          >
            <span className="block size-full rounded-full border-[3px] border-brand/40" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[34%] bottom-[30%] hidden size-3 lg:block"
            style={{ transform: `translate3d(0, ${shift * 42}px, 0)` }}
          >
            <span className="block size-full rounded-full bg-brand" />
          </div>

          {/* Center tilted photo with subtle scroll rotation */}
          <div
            className="relative z-10 w-full max-w-[400px] lg:absolute lg:top-[8%] lg:left-1/2 lg:-ml-[190px] lg:w-[380px]"
            style={{ transform: `translate3d(0, ${shift * -28}px, 0) rotate(${-3 + shift * 3.5}deg)` }}
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] border-8 border-white bg-mist shadow-[0_40px_80px_-30px_rgba(1,93,230,0.35)]">
              <Image
                src={DIFFERENTIATORS.image}
                alt={DIFFERENTIATORS.imageAlt}
                fill
                sizes="(max-width: 1024px) 400px, 380px"
                className="object-cover"
              />
            </div>
          </div>

          {/* 4 Scroll-drifting editorial annotation cards */}
          <div className="hidden lg:block">
            <div
              className="absolute top-[8%] left-0 z-20 w-[320px] will-change-transform"
              style={{ transform: `translate3d(0, ${shift * -52}px, 0)` }}
            >
              {cardEl(c1)}
            </div>
            <div
              className="absolute top-[16%] right-0 z-20 w-[320px] will-change-transform"
              style={{ transform: `translate3d(0, ${shift * 44}px, 0)` }}
            >
              {cardEl(c2)}
            </div>
            <div
              className="absolute bottom-[8%] left-[4%] z-20 w-[335px] will-change-transform"
              style={{ transform: `translate3d(0, ${shift * -34}px, 0)` }}
            >
              {cardEl(c3)}
            </div>
            <div
              className="absolute right-[2%] bottom-[6%] z-20 w-[320px] will-change-transform"
              style={{ transform: `translate3d(0, ${shift * 56}px, 0)` }}
            >
              {cardEl(c4)}
            </div>
          </div>

          {/* Tablet / Mobile grid */}
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:hidden">
            {DIFFERENTIATORS.items.map((item) => (
              <div key={item.number}>{cardEl(item)}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
