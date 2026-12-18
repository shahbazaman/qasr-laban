import Image from 'next/image';
import { cn } from '@/lib/cn';

/** Exact logo cropping window from live captured markup (`h-[51px] w-12 overflow-hidden`). */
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
    size === 'sm'
      ? 'h-[40px] w-[38px]'
      : size === 'lg'
        ? 'h-[62px] w-[58px]'
        : 'h-[51px] w-12';

  return (
    <span className={cn('relative block shrink-0 overflow-hidden', dims, className)}>
      <Image
        src="/images/real/logo.png"
        alt=""
        width={144}
        height={180}
        className={cn(
          'absolute top-[-15.76%] left-[-8.33%] h-[137.25%] w-[116.67%] max-w-none object-contain',
          variant === 'white' && 'brightness-0 invert'
        )}
        priority={size === 'md'}
      />
    </span>
  );
}
