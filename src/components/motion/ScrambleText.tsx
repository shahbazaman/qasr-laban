'use client';

import { useEffect, useRef, useState } from 'react';

const UPPER_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Exact TextFx scramble recipe extracted from 1stivv0f-qszx.js:
 * duration: Math.min(1.6, 0.5 + 0.03 * text.length), upperCase scramble,
 * triggers once at "top 88%" (rootMargin -12% bottom).
 */
export function ScrambleText({
  text,
  className = '',
  delayMs = 0,
}: {
  text: string;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);
  const [revealed, setRevealed] = useState(true);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let delayTimer = 0;
    let raf = 0;

    const runScramble = () => {
      const durationMs = Math.min(1600, 500 + 30 * text.length);
      const startTime = performance.now();
      setRevealed(true);

      const step = (now: number) => {
        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / durationMs);
        const settled = Math.floor(p * text.length);

        const next = text
          .split('')
          .map((ch, idx) => {
            if (!/[A-Za-z0-9]/.test(ch)) return ch;
            if (idx < settled) return ch;
            // Cycle crisp random uppercase letters matching GSAP scrambleText({ chars: "upperCase" })
            return UPPER_GLYPHS[Math.floor(Math.random() * UPPER_GLYPHS.length)];
          })
          .join('');

        setDisplay(next);
        if (p < 1) {
          raf = window.requestAnimationFrame(step);
        } else {
          setDisplay(text);
        }
      };

      raf = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        if (delayMs > 0) {
          delayTimer = window.setTimeout(runScramble, delayMs);
        } else {
          runScramble();
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -12% 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (delayTimer) window.clearTimeout(delayTimer);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [text, delayMs]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={text}
      style={{ opacity: revealed ? 1 : 0, transition: 'opacity 200ms ease' }}
    >
      {display}
    </span>
  );
}
