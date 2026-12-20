import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  variant = 'light',
}: {
  items: Crumb[];
  variant?: 'light' | 'dark';
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase',
          variant === 'dark' ? 'text-linen' : 'text-umber'
        )}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    'transition-colors hover:underline',
                    variant === 'dark' ? 'hover:text-gold' : 'hover:text-bronze'
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              )}
              {!isLast && <ChevronRight className="h-3 w-3 opacity-55" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
