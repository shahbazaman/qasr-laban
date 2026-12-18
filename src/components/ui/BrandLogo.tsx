import { SITE } from '@/data/site';
import { cn } from '@/lib/cn';
import { StarburstIcon } from './StarburstIcon';

export function BrandLogo({
  variant = 'blue',
  size = 'md',
  className,
}: {
  variant?: 'blue' | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const isWhite = variant === 'white';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 select-none',
        isWhite ? 'text-white' : 'text-brand',
        className
      )}
    >
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-full',
          isWhite ? 'bg-white text-brand' : 'bg-brand text-white',
          size === 'sm' && 'h-7 w-7',
          size === 'md' && 'h-8 w-8',
          size === 'lg' && 'h-11 w-11'
        )}
      >
        <StarburstIcon size={size === 'lg' ? 24 : 18} className="animate-star-cw" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display-cond tracking-[0.02em]',
            size === 'sm' && 'text-[19px]',
            size === 'md' && 'text-[22px]',
            size === 'lg' && 'text-[32px]'
          )}
        >
          {SITE.name}
        </span>
      </span>
    </span>
  );
}
