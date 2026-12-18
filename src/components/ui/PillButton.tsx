import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/cn';

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'blue' | 'white' | 'outline';
  className?: string;
  external?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  ariaLabel?: string;
  labelClassName?: string;
}

export function PillButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'blue',
  className,
  external = false,
  disabled = false,
  fullWidth = false,
  ariaLabel,
  labelClassName,
}: PillButtonProps) {
  const styles = cn(
    'group inline-flex h-11 shrink-0 items-center justify-between gap-[5px] rounded-full pr-[9px] pl-3 focus-visible:outline-2 focus-visible:outline-offset-2 transition-[transform,background-color] duration-300 ease-out-expo motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
    variant === 'blue' && 'bg-brand text-white hover:bg-brand-deep focus-visible:outline-brand',
    variant === 'white' && 'bg-white text-brand hover:bg-brand-soft focus-visible:outline-white',
    variant === 'outline' &&
      'border border-line bg-white text-brand hover:border-brand hover:bg-brand-soft focus-visible:outline-brand',
    fullWidth && 'w-full',
    className
  );

  const starSrc = variant === 'blue' ? '/svg/star-32-white.svg' : '/svg/star-32-blue.svg';
  const arrowSrc = variant === 'blue' ? '/svg/arrow-32-blue.svg' : '/svg/arrow-32-white.svg';

  const inner = (
    <>
      <span className={cn('whitespace-nowrap text-[13px] font-medium', labelClassName)}>
        {children}
      </span>
      <span className="relative grid size-[29px] shrink-0 place-items-center" aria-hidden="true">
        <Image
          src={starSrc}
          alt=""
          width={29}
          height={29}
          className="absolute inset-0 size-[29px] motion-safe:animate-star-cw"
        />
        <Image
          src={arrowSrc}
          alt=""
          width={8}
          height={8}
          className="relative size-2 transition-transform duration-300 ease-out-expo group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
        />
      </span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles}
          aria-label={ariaLabel}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={styles} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={styles}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}
