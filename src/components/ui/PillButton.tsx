import Link from 'next/link';
import { cn } from '@/lib/cn';
import { StarburstArrow } from './StarburstIcon';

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
}: PillButtonProps) {
  const styles = cn(
    'group inline-flex h-11 items-center gap-[8px] rounded-full pl-5 pr-[9px] text-[15px] font-medium whitespace-nowrap transition-all duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
    variant === 'blue' && 'bg-brand text-white hover:bg-brand-deep',
    variant === 'white' && 'bg-white text-brand hover:bg-brand-soft',
    variant === 'outline' &&
      'border border-brand/35 bg-white text-brand hover:border-brand hover:bg-brand-soft',
    fullWidth && 'w-full justify-between',
    className
  );

  const badgeVariant = variant === 'blue' ? 'onBlue' : 'onWhite';

  const inner = (
    <>
      <span>{children}</span>
      <StarburstArrow variant={badgeVariant} size={28} />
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
