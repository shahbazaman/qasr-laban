'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { ColorWipe } from '@/components/motion/ColorWipe';

/**
 * Exact polar-arc circular carousel ported verbatim from the live bundle (2s5c958yjdd80.js):
 * - Pivot center: (640, 1600) inside the 1280x472 stage
 * - Exact PNG content crop boxes for Layalee Velvet, Mango Muhallabia, Fazea Chocolate Cake
 * - Exact cubicBezier(0.65, 0, 0.35, 1) 850ms polar interpolation
 * - Side-to-side wrap arcs outward & fades out (0..0.5), snaps invisibly at 0.5, arcs in (0.5..1)
 * - Center card features interactive 3D pointer tilt & soft-light glint
 * - Stage scales 0.8->1 and rises y:90->0 on scroll entry
 * - Background uses exact ColorWipe clip-path inset(10% 4% 0% 4% round 48px) -> full-bleed 0
 */

interface ContentBox {
  w: number;
  h: number;
  x: number;
  y: number;
}

interface CarouselItem {
  name: string;
  image: string;
  natW: number;
  natH: number;
  content: ContentBox;
}

const ITEMS: CarouselItem[] = [
  {
    name: 'Layalee Velvet',
    image: '/images/real/product-layalee.png',
    natW: 1142,
    natH: 1377,
    content: { h: 492, w: 665, x: 244, y: 40 },
  },
  {
    name: 'Mango Muhallabia',
    image: '/images/real/product-mango.png',
    natW: 1142,
    natH: 1377,
    content: { h: 364, w: 407, x: 387, y: 993 },
  },
  {
    name: 'Fazea Chocolate Cake',
    image: '/images/real/product-fazea.png',
    natW: 1142,
    natH: 1377,
    content: { h: 463, w: 664, x: 253, y: 535 },
  },
];

const SLOTS = [
  // Slot 0: Center Top
  {
    align: '-50%',
    box: { h: 302.2, w: 337.9 },
    fit: 'area' as const,
    image: { r: 0, x: 637.1, y: 155.2 },
    label: { r: 0, x: 640, y: 362.1 },
  },
  // Slot 1: Right
  {
    align: '0%',
    box: { h: 278.2, w: 398.9 },
    fit: 'contain' as const,
    image: { r: 33.73, x: 1227.8, y: 271.2 },
    label: { r: 21.39, x: 1024.3, y: 386.6 },
  },
  // Slot 2: Left
  {
    align: '-100%',
    box: { h: 314, w: 424.5 },
    fit: 'contain' as const,
    image: { r: -9.19, x: 35, y: 262.3 },
    label: { r: -30.35, x: 227.3, y: 380 },
  },
];

const PIVOT_X = 640;
const PIVOT_Y = 1600;
const DURATION_MS = 850;
const LABEL_DELAY_MS = 50;

function slotOf(itemIdx: number, activeIdx: number): number {
  return (itemIdx - activeIdx + ITEMS.length) % ITEMS.length;
}

interface Pose {
  x: number;
  y: number;
  r: number;
  s: number;
  opacity: number;
}

function getImagePose(itemIdx: number, slotIdx: number): Pose {
  const slot = SLOTS[slotIdx];
  const { content } = ITEMS[itemIdx];
  const s =
    slot.fit === 'area'
      ? Math.sqrt((slot.box.w * slot.box.h) / (content.w * content.h))
      : Math.min(slot.box.w / content.w, slot.box.h / content.h);
  const offset = slotIdx === 0 ? 0 : ((slot.box.w - content.w * s) / 2) * (slotIdx === 1 ? -1 : 1);
  // Matches exact source formula: item's "home side" tilt ratio
  const r = slotOf(itemIdx, 1) === slotIdx ? slot.image.r : 0.4 * slot.image.r;
  const rad = (r * Math.PI) / 180;
  return {
    x: slot.image.x + offset * Math.cos(rad),
    y: slot.image.y + offset * Math.sin(rad),
    r,
    s,
    opacity: 1,
  };
}

function getLabelPose(slotIdx: number): Pose {
  const l = SLOTS[slotIdx].label;
  return { x: l.x, y: l.y, r: l.r, s: 1, opacity: 1 };
}

function toPolar(pt: { x: number; y: number }) {
  return {
    a: Math.atan2(pt.x - PIVOT_X, PIVOT_Y - pt.y),
    d: Math.hypot(pt.x - PIVOT_X, PIVOT_Y - pt.y),
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Exact cubic-bezier(0.65, 0, 0.35, 1) solver
function cubicInOut(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  // Newton-Raphson for bezier x1=0.65, x2=0.35
  let t = x;
  for (let i = 0; i < 6; i++) {
    const inv = 1 - t;
    const bx = 3 * inv * inv * t * 0.65 + 3 * inv * t * t * 0.35 + t * t * t;
    const dbx = 3 * inv * inv * 0.65 + 6 * inv * t * (0.35 - 0.65) + 3 * t * t * (1 - 0.35);
    if (Math.abs(dbx) < 1e-6) break;
    t -= (bx - x) / dbx;
  }
  const inv = 1 - t;
  return 3 * inv * inv * t * 0 + 3 * inv * t * t * 1 + t * t * t;
}

function sampleArc(
  from: Pose,
  to: Pose,
  center: Pose,
  isWrap: boolean,
  dir: number,
  easedT: number
): Pose {
  const pFrom = toPolar(from);
  const pTo = toPolar(to);
  const centerA = toPolar(center).a;

  if (!isWrap) {
    const a = lerp(pFrom.a, pTo.a, easedT);
    const d = lerp(pFrom.d, pTo.d, easedT);
    return {
      x: PIVOT_X + d * Math.sin(a),
      y: PIVOT_Y - d * Math.cos(a),
      r: lerp(from.r, to.r, easedT),
      s: lerp(from.s, to.s, easedT),
      opacity: 1,
    };
  }

  // Exact hidden side-to-side wrap along the polar circle
  if (easedT <= 0.5) {
    const u = Math.min(2 * easedT, 1);
    const a = pFrom.a - dir * Math.abs(pFrom.a - centerA) * u;
    return {
      x: PIVOT_X + pFrom.d * Math.sin(a),
      y: PIVOT_Y - pFrom.d * Math.cos(a),
      r: from.r,
      s: from.s,
      opacity: Math.max(0, 1 - u),
    };
  }

  const u = Math.min(2 - 2 * easedT, 1);
  const a = pTo.a + dir * Math.abs(pTo.a - centerA) * u;
  return {
    x: PIVOT_X + pTo.d * Math.sin(a),
    y: PIVOT_Y - pTo.d * Math.cos(a),
    r: to.r,
    s: to.s,
    opacity: Math.max(0, 1 - u),
  };
}

function CenterTiltProduct({
  item,
  isCenter,
}: {
  item: CarouselItem;
  isCenter: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1, gx: 50, gy: 50, hovering: false });
  const { content } = item;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isCenter || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -2 * (py - 0.5) * 12,
      ry: (px - 0.5) * 24,
      scale: 1.04,
      gx: px * 100,
      gy: py * 100,
      hovering: true,
    });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0, scale: 1, gx: 50, gy: 50, hovering: false });

  return (
    <div className="absolute top-0 left-0 size-0">
      <div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="absolute overflow-hidden transition-transform duration-300 ease-[var(--ease-out-expo)]"
        style={{
          width: content.w,
          height: content.h,
          left: -content.w / 2,
          top: -content.h / 2,
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
        }}
      >
        <Image
          src={item.image}
          alt={isCenter ? item.name : ''}
          width={item.natW}
          height={item.natH}
          sizes="(min-width: 1024px) 960px, 540px"
          className="pointer-events-none absolute max-w-none select-none"
          style={{ left: -content.x, top: -content.y, width: item.natW, height: item.natH }}
          draggable={false}
          priority={isCenter}
        />
        {isCenter && tilt.hovering && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-soft-light"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.85), transparent 55%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}

export function ProductsCarousel() {
  const [activeIdx, setActiveIdx] = useState(1); // starts on Mango Muhallabia (index 1), matching live site!
  const [prevIdx, setPrevIdx] = useState(1);
  const [dir, setDir] = useState(1);
  const [progress, setProgress] = useState(1);
  const [labelProgress, setLabelProgress] = useState(1);
  const [stageScroll, setStageScroll] = useState(1);

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const animRaf = useRef(0);

  // Scroll entry scale 0.8->1 and y 90->0 (matches live Products useScroll)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;

    const update = () => {
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const raw = (vh - r.top) / (vh * 0.5);
      setStageScroll(Math.max(0, Math.min(1, raw)));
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

  const step = (delta: 1 | -1) => {
    const nextIdx = (activeIdx + delta + ITEMS.length) % ITEMS.length;
    setPrevIdx(activeIdx);
    setDir(delta);
    setActiveIdx(nextIdx);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      setLabelProgress(1);
      return;
    }

    if (animRaf.current) window.cancelAnimationFrame(animRaf.current);
    setProgress(0);
    setLabelProgress(0);

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const tImg = Math.min(1, elapsed / DURATION_MS);
      const tLbl = Math.max(0, Math.min(1, (elapsed - LABEL_DELAY_MS) / DURATION_MS));
      setProgress(cubicInOut(tImg));
      setLabelProgress(cubicInOut(tLbl));
      if (tImg < 1 || tLbl < 1) {
        animRaf.current = window.requestAnimationFrame(tick);
      }
    };
    animRaf.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (animRaf.current) window.cancelAnimationFrame(animRaf.current);
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    pointerStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const sx = pointerStartX.current;
    pointerStartX.current = null;
    const ex = e.changedTouches[0]?.clientX;
    if (sx !== null && ex !== undefined && Math.abs(ex - sx) > 40) {
      step(ex < sx ? 1 : -1);
    }
  };

  const stageScale = 0.8 + stageScroll * 0.2;
  const stageY = (1 - stageScroll) * 90;

  return (
    <section
      id="products"
      className="on-blue relative isolate overflow-hidden bg-paper py-16 md:py-24"
      onKeyDown={onKeyDown}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Featured products showcase"
    >
      {/* Exact ColorWipe: inset(10% 4% 0% 4% round 48px) -> full-bleed 0px gap */}
      <ColorWipe className="bg-brand" />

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

      {/* Exact 1280x472 polar-arc stage */}
      <div
        ref={stageRef}
        aria-label="Featured products"
        className="relative mt-[50px] h-[230px] touch-pan-y sm:h-[354px] lg:h-[472px]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        data-cursor="DRAG"
      >
        <p aria-live="polite" className="sr-only">
          {ITEMS[activeIdx]?.name}
        </p>

        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${stageY}px, 0) scale(${stageScale})` }}
        >
          <div className="absolute top-0 left-1/2 h-[472px] w-[1280px] origin-top -translate-x-1/2 scale-[0.55] sm:scale-75 lg:scale-100">
            {ITEMS.map((item, idx) => {
              const curSlot = slotOf(idx, activeIdx);
              const oldSlot = slotOf(idx, prevIdx);
              const isCenter = curSlot === 0;
              const isWrap = oldSlot !== curSlot && oldSlot !== 0 && curSlot !== 0;

              const imgPose = sampleArc(
                getImagePose(idx, oldSlot),
                getImagePose(idx, curSlot),
                getImagePose(idx, 0),
                isWrap,
                dir,
                progress
              );

              const lblPose = sampleArc(
                getLabelPose(oldSlot),
                getLabelPose(curSlot),
                getLabelPose(0),
                isWrap,
                dir,
                labelProgress
              );

              const align = isWrap && labelProgress <= 0.5 ? SLOTS[oldSlot].align : SLOTS[curSlot].align;

              return (
                <div key={item.name} aria-hidden={!isCenter} className={isCenter ? 'z-10' : 'z-0'}>
                  {/* Orbiting Product Image */}
                  <div
                    className="absolute top-0 left-0 size-0 will-change-transform"
                    style={{
                      transform: `translate3d(${imgPose.x}px, ${imgPose.y}px, 0) rotate(${imgPose.r}deg) scale(${imgPose.s})`,
                      opacity: imgPose.opacity,
                      zIndex: isCenter ? 10 : 1,
                    }}
                  >
                    <button
                      type="button"
                      tabIndex={isCenter ? 0 : -1}
                      aria-label={item.name}
                      onClick={() => {
                        if (curSlot === 1) step(1);
                        if (curSlot === 2) step(-1);
                      }}
                      className="size-0 cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-none"
                    >
                      <CenterTiltProduct item={item} isCenter={isCenter} />
                    </button>
                  </div>

                  {/* Orbiting Product Label */}
                  <div
                    className="pointer-events-none absolute top-0 left-0 size-0 will-change-transform"
                    style={{
                      transform: `translate3d(${lblPose.x}px, ${lblPose.y}px, 0) rotate(${lblPose.r}deg)`,
                      opacity: lblPose.opacity,
                      zIndex: isCenter ? 12 : 2,
                    }}
                  >
                    <p
                      className="absolute top-0 left-0 overflow-hidden font-display text-[48px] font-extrabold whitespace-nowrap text-cream uppercase"
                      style={{ transform: `translate(${align}, -50%)` }}
                    >
                      <span className="block">{item.name}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Twin spinning white starburst controls */}
      <div className="relative z-20 mt-4 flex justify-center gap-6 lg:mt-0">
        <button
          type="button"
          onClick={() => step(-1)}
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
              width={13}
              height={13}
              className="relative size-[13px]"
            />
          </span>
        </button>

        <button
          type="button"
          onClick={() => step(1)}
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
              width={13}
              height={13}
              className="relative size-[13px]"
            />
          </span>
        </button>
      </div>
    </section>
  );
}
