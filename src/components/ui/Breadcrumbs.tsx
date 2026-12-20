import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

export function Breadcrumbs({
  items,
  variant = 'light',
}: {
  items: Array<{ label: string; href?: string }>;
  variant?: 'light' | 'dark';
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase',
          variant === 'dark' ? 'text-white/80' : 'text-brand/75'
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
                    variant === 'dark' ? 'hover:text-white' : 'hover:text-brand'
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              )}
              {!isLast && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
