'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

interface SplitHeadingProps {
  lines: string[][];
  as?: 'h1' | 'h2';
  className?: string;
  immediate?: boolean;
  srOnlyText?: string;
  maxLgInlineFirstTwo?: boolean;
}

export function SplitHeading({
  lines,
  as = 'h2',
  className,
  immediate = false,
  srOnlyText,
  maxLgInlineFirstTwo = false,
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const Tag = as;
  const fullText = srOnlyText || lines.map((l) => l.join(' ')).join(' ');
  let wordCounter = 0;

  return (
    <Tag
      ref={ref}
      className={cn(
        maxLgInlineFirstTwo &&
          'max-lg:[&_.split-line:nth-child(-n+2)]:inline-block! max-lg:[&_.split-line:nth-child(1)]:mr-[0.25em]',
        className
      )}
      {...(immediate ? { 'data-immediate': '' } : shown ? { 'data-shown': '' } : {})}
    >
      <span className="sr-only">{fullText}</span>
      <span className="block" aria-hidden="true">
        {lines.map((words, lineIdx) => (
          <span key={lineIdx} className="split-line">
            {words.map((word, wIdx) => {
              const i = wordCounter++;
              return (
                <span
                  key={`${lineIdx}-${wIdx}-${word}`}
                  className="split-word"
                  style={{ '--i': i } as React.CSSProperties}
                >
                  {word}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Tag>
  );
}
