'use client';

import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function ScrambleText({
  text,
  className = '',
  durationMs = 820,
}: {
  text: string;
  className?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        const intervalMs = 32;
        const totalFrames = Math.max(18, Math.round(durationMs / intervalMs));
        let frame = 0;

        timer = window.setInterval(() => {
          frame += 1;
          const settledCount = Math.floor((frame / totalFrames) * text.length);
          const next = text
            .split('')
            .map((ch, idx) => {
              if (!/[A-Za-z0-9]/.test(ch)) return ch;
              if (idx < settledCount) return ch;
              const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              return ch === ch.toLowerCase() ? glyph.toLowerCase() : glyph;
            })
            .join('');

          setDisplay(next);
          if (frame >= totalFrames) {
            window.clearInterval(timer);
            setDisplay(text);
          }
        }, intervalMs);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, [text, durationMs]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  );
}
