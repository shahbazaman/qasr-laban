import { SITE } from '@/data/site';

export function ArabicWatermark({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none leading-none font-black text-white/[0.11] ${className}`}
      style={{ fontSize: 'clamp(10rem, 24vw, 22rem)' }}
    >
      {SITE.arabicWatermark}
    </div>
  );
}
