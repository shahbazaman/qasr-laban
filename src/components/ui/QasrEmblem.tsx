import { cn } from '@/lib/cn';

/**
 * Original architectural Egyptian arch monogram for Qasr Laban Atelier.
 * Replaces the previous clone-era logo styling to harmonize with Obsidian + Saffron Gold.
 */
export function QasrEmblem({
  tone = 'gold',
  size = 'md',
  showWordmark = false,
  className,
}: {
  tone?: 'gold' | 'dark' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}) {
  const stroke =
    tone === 'dark' ? '#1a1714' : tone === 'ivory' ? '#f5f0e6' : '#dfb15b';
  const textTone =
    tone === 'dark' ? 'text-espresso' : tone === 'ivory' ? 'text-[#f5f0e6]' : 'text-gold';
  const iconDims = size === 'sm' ? 'h-8 w-7' : size === 'lg' ? 'h-12 w-10' : 'h-9 w-8';

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg
        viewBox="0 0 36 44"
        fill="none"
        aria-hidden="true"
        className={cn(iconDims, 'shrink-0')}
      >
        <path
          d="M3 41V18C3 8.5 18 3 18 3C18 3 33 8.5 33 18V41"
          stroke={stroke}
          strokeWidth="1.5"
        />
        <path
          d="M8.5 41V19.5C8.5 12.8 18 9 18 9C18 9 27.5 12.8 27.5 19.5V41"
          stroke={stroke}
          strokeWidth="1"
          opacity="0.55"
        />
        <circle cx="18" cy="23" r="4.2" stroke={stroke} strokeWidth="1.4" />
        <path d="M18 30.5L21.5 34L18 37.5L14.5 34L18 30.5Z" fill={stroke} />
      </svg>
      {showWordmark && (
        <span className={cn('flex flex-col leading-none', textTone)}>
          <span className="font-display-serif text-[21px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase sm:text-[23px]">
            Qasr Laban
          </span>
          <span className="mt-1 font-mono text-[9px] tracking-[0.28em] uppercase opacity-75">
            قصر لبن · Est. Kerala
          </span>
        </span>
      )}
    </span>
  );
}
