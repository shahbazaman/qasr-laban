'use client';

import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        let frame = 0;
        const total = Math.max(18, text.length * 1.4);
        const timer = window.setInterval(() => {
          frame += 1;
          const settled = Math.floor((frame / total) * text.length);
          const next = text
            .split('')
            .map((ch, idx) => {
              if (ch === ' ' || ch === '?' || ch === ',' || ch === '.') return ch;
              if (idx < settled) return ch;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join('');
          setDisplay(next);
          if (frame >= total) {
            window.clearInterval(timer);
            setDisplay(text);
          }
        }, 28);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  );
}
