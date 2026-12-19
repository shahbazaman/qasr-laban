import Image from 'next/image';
import { cn } from '@/lib/cn';

/** Square Qasr Laban arched crest emblem (`/images/real/logo.png`, 1024×1024). */
export function BrandLogo({
  variant = 'blue',
  size = 'md',
  className,
}: {
  variant?: 'blue' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dims =
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-[76px] w-[76px]' : 'h-[48px] w-[48px]';

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden',
        variant === 'white' && 'rounded-xl bg-white p-1 shadow-sm',
        dims,
        className
      )}
    >
      <Image
        src="/images/real/logo.png"
        alt=""
        width={128}
        height={128}
        className="h-full w-full object-contain"
        priority={size === 'md'}
      />
    </span>
  );
}
