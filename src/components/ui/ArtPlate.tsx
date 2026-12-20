import { cn } from '@/lib/cn';

export type PlateMood =
  | 'saffron'
  | 'cocoa'
  | 'pistachio'
  | 'velvet'
  | 'caramel'
  | 'cream'
  | 'obsidian';

const MOOD_STYLE: Record<
  PlateMood,
  { bg: string; glow: string; line: string; accent: string; ink: string }
> = {
  saffron: {
    bg: 'from-[#2c2111] via-[#593c14] to-[#c9953b]',
    glow: 'radial-gradient(circle at 65% 28%, rgba(255, 224, 150, 0.52), transparent 56%)',
    line: 'rgba(255, 242, 208, 0.34)',
    accent: '#ecc475',
    ink: 'text-[#fff7e4]',
  },
  cocoa: {
    bg: 'from-[#140e0c] via-[#2f1d16] to-[#633c29]',
    glow: 'radial-gradient(circle at 38% 30%, rgba(214, 148, 92, 0.38), transparent 58%)',
    line: 'rgba(245, 226, 202, 0.28)',
    accent: '#dfb15b',
    ink: 'text-[#f7efe4]',
  },
  pistachio: {
    bg: 'from-[#121c16] via-[#274030] to-[#5a7d60]',
    glow: 'radial-gradient(circle at 60% 30%, rgba(214, 232, 204, 0.4), transparent 58%)',
    line: 'rgba(230, 240, 224, 0.3)',
    accent: '#d7e2d8',
    ink: 'text-[#f3f7f0]',
  },
  velvet: {
    bg: 'from-[#210f14] via-[#521e2b] to-[#8f384a]',
    glow: 'radial-gradient(circle at 50% 30%, rgba(252, 202, 209, 0.38), transparent 55%)',
    line: 'rgba(252, 230, 232, 0.3)',
    accent: '#f0bcc4',
    ink: 'text-[#fdf2f3]',
  },
  caramel: {
    bg: 'from-[#24160e] via-[#57341a] to-[#a66931]',
    glow: 'radial-gradient(circle at 58% 26%, rgba(252, 219, 174, 0.44), transparent 58%)',
    line: 'rgba(252, 232, 202, 0.32)',
    accent: '#ecc475',
    ink: 'text-[#fff5e6]',
  },
  cream: {
    bg: 'from-[#d8cebe] via-[#ede5d8] to-[#f9f5ee]',
    glow: 'radial-gradient(circle at 50% 25%, rgba(255, 255, 255, 0.8), transparent 60%)',
    line: 'rgba(26, 23, 20, 0.2)',
    accent: '#7a5312',
    ink: 'text-espresso',
  },
  obsidian: {
    bg: 'from-[#0c110f] via-[#17211d] to-[#26342e]',
    glow: 'radial-gradient(circle at 60% 24%, rgba(223, 177, 91, 0.34), transparent 54%)',
    line: 'rgba(223, 177, 91, 0.35)',
    accent: '#dfb15b',
    ink: 'text-[#f5f0e6]',
  },
};

/**
 * Original generative editorial art plate (pure CSS + SVG geometry).
 * Designed as an intentional art-directed placeholder catalogued in ASSETS_TODO.md.
 */
export function ArtPlate({
  mood = 'saffron',
  indexLabel,
  title,
  subtitle,
  variant = 'arch',
  className,
}: {
  mood?: PlateMood;
  indexLabel?: string;
  title?: string;
  subtitle?: string;
  variant?: 'arch' | 'rect';
  className?: string;
}) {
  const m = MOOD_STYLE[mood];

  return (
    <div
      className={cn(
        'relative isolate overflow-hidden bg-gradient-to-br',
        m.bg,
        variant === 'arch' ? 'rounded-t-full rounded-b-none' : 'rounded-[2px]',
        className
      )}
    >
      {/* Ambient radial light */}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: m.glow }} />
      {/* Subtle architectural dot grain */}
      <div aria-hidden="true" className="bg-grain absolute inset-0 opacity-70" />

      {/* Minimal Egyptian geometric arch & celestial ring */}
      <svg
        viewBox="0 0 320 400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M64 388V184C64 114 160 66 160 66C160 66 256 114 256 184V388"
          stroke={m.line}
          strokeWidth="1.2"
        />
        <circle cx="160" cy="192" r="56" stroke={m.line} strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="160" cy="192" r="26" fill={m.accent} opacity="0.22" />
        <path d="M160 156L168 192L160 228L152 192L160 156Z" fill={m.accent} opacity="0.55" />
        <line x1="28" y1="342" x2="292" y2="342" stroke={m.line} strokeWidth="0.9" />
      </svg>

      {/* Metadata overlay */}
      {(indexLabel || title || subtitle) && (
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 sm:p-6',
            m.ink
          )}
        >
          {indexLabel && (
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-75">
              {indexLabel}
            </span>
          )}
          {title && (
            <p className="font-display-serif text-[22px] leading-[1.08] font-medium italic sm:text-[26px]">
              {title}
            </p>
          )}
          {subtitle && (
            <p className="font-sans text-[12px] leading-snug opacity-80">{subtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}
