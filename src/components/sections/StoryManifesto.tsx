'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { STORY_MANIFESTO } from '@/data/pages';
import { PillButton } from '@/components/ui/PillButton';
import { ScrambleText } from '@/components/motion/ScrambleText';

interface StoryWordProps {
  children: string;
  active: boolean;
  noColorDim?: boolean;
}

function StoryWord({ children, active, noColorDim = false }: StoryWordProps) {
  return (
    <span
      className={`inline-block cursor-default transition-[translate,rotate,opacity,color] duration-300 ease-[var(--ease-out-expo)] will-change-transform hover:-translate-y-[0.1em] hover:-rotate-3 ${
        noColorDim ? '' : 'hover:text-brand'
      }`}
      style={{ opacity: active ? 1 : 0.16 }}
    >
      {children}
    </span>
  );
}

interface StoryPillProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  progress: number;
}

function StoryPill({ src, alt, width, height, progress }: StoryPillProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  // Smooth ease-out so the reveal glides to a crisp stop as it fills the dashed border
  const eased = 1 - Math.pow(1 - clamped, 2);
  const insetX = (1 - eased) * 50;
  const zoomScale = 1.65 - eased * 0.65;

  return (
    <span className="group/pill relative inline-block h-[0.9em] w-[2.3em] align-[-0.08em] transition-[scale,rotate] duration-500 ease-[var(--ease-out-expo)] hover:z-10 hover:scale-[1.35] hover:rotate-6">
      {/* Low-opacity dashed pill outline matching the reference */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border-[2px] border-dashed border-brand/25"
      />
      {/* Center-to-sides expanding pill mask */}
      <span
        className="absolute inset-0 block overflow-hidden rounded-full will-change-[clip-path]"
        style={{
          clipPath: `inset(0% ${insetX}% 0% ${insetX}% round 9999px)`,
        }}
      >
        {/* Scroll-driven zoom-out wrapper (separate from hover zoom so they never conflict) */}
        <span
          className="block h-full w-full origin-center will-change-transform"
          style={{
            transform: `scale(${zoomScale})`,
          }}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="h-full w-full object-cover transition-[scale] duration-700 ease-[var(--ease-out-expo)] group-hover/pill:scale-125"
          />
        </span>
      </span>
    </span>
  );
}

export function StoryManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setProgress(1));
      return () => window.cancelAnimationFrame(id);
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.18;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalSteps = 29;
  const isStepActive = (idx: number) => progress >= (idx / totalSteps) * 0.92;
  const getPillProgress = (start: number, span: number) =>
    Math.max(0, Math.min(1, (progress - start) / span));

  return (
    <section id="about-story" ref={sectionRef} className="overflow-x-clip bg-paper pt-8 pb-6 md:pt-12">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 lg:px-[72px]">
        <p className="mb-6 font-grotesque text-[16px] font-bold tracking-[0.08em] text-brand uppercase sm:text-[18px] lg:text-[20px]">
          <ScrambleText text={STORY_MANIFESTO.eyebrow} />
        </p>

        <p className="relative isolate max-w-[1113px] font-grotesque text-[clamp(1.625rem,3.75vw,3rem)] leading-[1.4] font-bold tracking-[-0.025em] text-brand">
          <StoryWord active={isStepActive(0)}>Qasr</StoryWord>{' '}
          <StoryWord active={isStepActive(1)}>Laban</StoryWord>{' '}
          <StoryWord active={isStepActive(2)}>was</StoryWord>{' '}
          <StoryWord active={isStepActive(3)}>born</StoryWord>{' '}
          <StoryWord active={isStepActive(4)}>in</StoryWord>{' '}
          <StoryWord active={isStepActive(5)}>India</StoryWord>{' '}
          <StoryWord active={isStepActive(6)}>in</StoryWord>{' '}
          <StoryWord active={isStepActive(7)}>2025,</StoryWord>{' '}
          <StoryWord active={isStepActive(8)}>when</StoryWord>{' '}
          <span className="story-highlight">
            <StoryWord active={isStepActive(9)} noColorDim>a</StoryWord>{' '}
            <StoryWord active={isStepActive(10)} noColorDim>group</StoryWord>{' '}
            <StoryWord active={isStepActive(11)} noColorDim>of</StoryWord>{' '}
            <StoryWord active={isStepActive(12)} noColorDim>friends</StoryWord>
          </span>{' '}
          <StoryPill
            src="/images/real/hero.png"
            alt="Qasr Laban pistachio milkshake, strawberry creme jar, mango pudding and a gold dessert box on a tiled table"
            width={110}
            height={43}
            progress={getPillProgress(0.32, 0.24)}
          />{' '}
          <StoryWord active={isStepActive(14)}>set</StoryWord>{' '}
          <StoryWord active={isStepActive(15)}>out</StoryWord>{' '}
          <StoryWord active={isStepActive(16)}>to</StoryWord>{' '}
          <StoryWord active={isStepActive(17)}>share</StoryWord>{' '}
          <StoryWord active={isStepActive(18)}>their</StoryWord>{' '}
          <StoryWord active={isStepActive(19)}>love</StoryWord>{' '}
          <StoryWord active={isStepActive(20)}>for</StoryWord>{' '}
          <span className="story-highlight">
            <StoryWord active={isStepActive(21)} noColorDim>Egyptian</StoryWord>{' '}
            <StoryWord active={isStepActive(22)} noColorDim>desserts</StoryWord>
          </span>{' '}
          <StoryPill
            src="/images/real/mango.jpg"
            alt=""
            width={110}
            height={43}
            progress={getPillProgress(0.54, 0.24)}
          />{' '}
          <StoryWord active={isStepActive(24)}>with</StoryWord>{' '}
          <StoryWord active={isStepActive(25)}>people</StoryWord>{' '}
          <StoryWord active={isStepActive(26)}>across</StoryWord>{' '}
          <StoryWord active={isStepActive(27)}>the</StoryWord>{' '}
          <StoryWord active={isStepActive(28)}>country.</StoryWord>{' '}
          <StoryPill
            src="/images/real/lotus-shake.jpg"
            alt=""
            width={133}
            height={52}
            progress={getPillProgress(0.74, 0.24)}
          />
        </p>

        <div className="mt-10 border-t border-line pt-8 lg:mt-12 lg:pt-10">
          <div className="max-w-7xl space-y-5 font-grotesque text-[18px] leading-[1.6] font-medium text-pretty text-brand sm:text-[20px]">
            <p>
              <a
                href="https://www.instagram.com/qasr_laban/reels/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
              >
                Qasr Laban
              </a>{' '}
              is an Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil Nadu,
              reachable via their central helpline at{' '}
              <a
                href="tel:+917736171519"
                className="font-bold underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
              >
                +91 77361 71519
              </a>{' '}
              and online on{' '}
              <a
                href="https://www.instagram.com/qasr_laban/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
              >
                Qasr Laban Official Instagram
              </a>
              . Known for creamy milk puddings and viral Middle Eastern treats, the brand offers
              dine-in, takeaway, and delivery through Swiggy and Zomato.
            </p>
          </div>
          <div className="mt-8">
            <PillButton href={STORY_MANIFESTO.ctaHref} variant="blue" className="w-[170px]">
              {STORY_MANIFESTO.ctaLabel}
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
