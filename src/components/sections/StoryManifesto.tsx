'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { STORY_MANIFESTO } from '@/data/pages';
import { PillButton } from '@/components/ui/PillButton';

interface Token {
  type: 'word' | 'pill';
  value: string;
  src?: string;
  alt?: string;
}

const TOKENS: Token[] = [
  ...STORY_MANIFESTO.statementBeforePill1.split(' ').map((w) => ({ type: 'word' as const, value: w })),
  {
    type: 'pill',
    value: 'pill-1',
    src: '/images/story-hero-pill.svg',
    alt: 'Creamy laban cup placeholder',
  },
  ...STORY_MANIFESTO.statementBetween12.split(' ').map((w) => ({ type: 'word' as const, value: w })),
  {
    type: 'pill',
    value: 'pill-2',
    src: '/images/story-mango.svg',
    alt: 'Mango dessert cup placeholder',
  },
  ...STORY_MANIFESTO.statementBetween23.split(' ').map((w) => ({ type: 'word' as const, value: w })),
  {
    type: 'pill',
    value: 'pill-3',
    src: '/images/story-lotus.svg',
    alt: 'Caramel shake placeholder',
  },
  ...STORY_MANIFESTO.statementAfterPill3.split(' ').map((w) => ({ type: 'word' as const, value: w })),
];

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

  return (
    <section ref={sectionRef} className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p className="mb-6 text-xs font-bold tracking-[0.16em] text-brand uppercase md:text-center">
          {STORY_MANIFESTO.eyebrow}
        </p>

        <p
          className="mx-auto max-w-5xl font-sans leading-[1.28] font-semibold tracking-[-0.02em] md:text-center"
          style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.15rem)' }}
        >
          {TOKENS.map((tok, i) => {
            const threshold = i / Math.max(1, TOKENS.length - 1);
            const active = progress >= threshold * 0.9;

            if (tok.type === 'pill' && tok.src) {
              return (
                <span
                  key={tok.value}
                  className="mx-2 inline-flex align-middle transition-all duration-500 ease-[var(--ease-spring)]"
                  style={{
                    transform: active ? 'scale(1)' : 'scale(0.86)',
                    opacity: active ? 1 : 0.45,
                  }}
                >
                  <Image
                    src={tok.src}
                    alt={tok.alt || ''}
                    width={96}
                    height={54}
                    className="h-[0.82em] w-[1.65em] rounded-full border border-brand/25 object-cover shadow-sm"
                  />
                </span>
              );
            }

            return (
              <span
                key={`${tok.value}-${i}`}
                className="transition-colors duration-300"
                style={{
                  color: active ? '#015de6' : 'rgba(1, 93, 230, 0.22)',
                }}
              >
                {tok.value}{' '}
              </span>
            );
          })}
        </p>

        <div className="mt-14 border-t border-brand/25 pt-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="space-y-4 text-[16px] leading-relaxed text-brand/90 md:col-span-8 md:columns-2 md:gap-8 md:space-y-0">
              {STORY_MANIFESTO.paragraphs.map((p, idx) => (
                <p key={idx} className="break-inside-avoid">
                  {p}
                </p>
              ))}
            </div>
            <div className="flex md:col-span-4 md:justify-end">
              <PillButton href={STORY_MANIFESTO.ctaHref} variant="blue">
                {STORY_MANIFESTO.ctaLabel}
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
