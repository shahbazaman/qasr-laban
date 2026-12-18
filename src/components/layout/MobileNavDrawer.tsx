'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { HEADER_CTA, NAV_LINKS } from '@/data/site';
import { cn } from '@/lib/cn';
import { PillButton } from '@/components/ui/PillButton';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileNavDrawer({ open, onClose, pathname, triggerRef }: MobileNavDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    document.body.classList.add('overflow-hidden');
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div
        className="fixed inset-0 bg-[#041e4d]/35 backdrop-blur-[2px] transition-opacity"
        onClick={() => {
          onClose();
          triggerRef.current?.focus();
        }}
        aria-hidden="true"
      />
      <div className="fixed top-[104px] right-4 left-4 mx-auto max-w-[440px] animate-page-in rounded-3xl border border-brand bg-white p-5 shadow-2xl">
        <div className="mb-3 flex items-center justify-between border-b border-brand/15 pb-3">
          <span className="text-xs font-bold tracking-[0.12em] text-brand/70 uppercase">
            Menu
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => {
              onClose();
              triggerRef.current?.focus();
            }}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand/25 text-brand transition-colors hover:bg-brand hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile links" className="flex flex-col">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  'rounded-xl px-3 py-3 text-[16px] text-brand transition-colors hover:bg-brand-soft',
                  active ? 'bg-brand-soft/60 font-bold' : 'font-normal'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 border-t border-brand/15 pt-4">
          <PillButton
            href={HEADER_CTA.href}
            onClick={onClose}
            variant="blue"
            fullWidth
          >
            {HEADER_CTA.label}
          </PillButton>
        </div>
      </div>
    </div>
  );
}
