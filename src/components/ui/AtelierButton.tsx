import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';

type ButtonTone = 'gold' | 'dark' | 'ghost-dark' | 'ghost-light' | 'link-dark' | 'link-light';

interface AtelierButtonProps {
  href?: string;
  onClick?: () => void;
  tone?: ButtonTone;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const STYLES: Record<ButtonTone, string> = {
  gold: 'bg-gold text-obsidian hover:bg-gold-bright px-6 py-3.5 rounded-[2px] border border-gold',
  dark: 'bg-obsidian text-[#f5f0e6] hover:bg-obsidian-elev px-6 py-3.5 rounded-[2px] border border-obsidian',
  'ghost-dark':
    'bg-transparent text-[#f5f0e6] border border-[#f5f0e6]/30 hover:border-gold hover:text-gold px-6 py-3.5 rounded-[2px]',
  'ghost-light':
    'bg-transparent text-espresso border border-espresso/25 hover:border-bronze hover:text-bronze px-6 py-3.5 rounded-[2px]',
  'link-dark': 'link-underline text-gold hover:text-gold-bright px-0 py-1',
  'link-light': 'link-underline text-bronze hover:text-espresso px-0 py-1',
};

export function AtelierButton({
  href,
  onClick,
  tone = 'gold',
  external = false,
  children,
  className,
  type = 'button',
  disabled = false,
}: AtelierButtonProps) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-300 ease-[var(--ease-palace)] disabled:opacity-50 disabled:pointer-events-none',
    STYLES[tone],
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-300 ease-[var(--ease-palace)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {inner}
    </button>
  );
}
