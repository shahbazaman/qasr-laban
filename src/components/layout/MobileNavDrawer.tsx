'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/data/site';
import { QasrEmblem } from '@/components/ui/QasrEmblem';

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

/** Full-screen obsidian editorial overlay menu for mobile & tablet. */
export function MobileNavDrawer({ open, onClose, returnFocusRef }: MobileNavDrawerProps) {
  const pathname = usePathname();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const triggerEl = returnFocusRef.current;
    document.body.classList.add('overflow-hidden');
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKey);
      triggerEl?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  if (!open) return null;

  return (
    <div
      id="atelier-overlay-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-obsidian px-6 py-6 text-[#f5f0e6]"
    >
      <div className="flex items-center justify-between border-b border-[#f5f0e6]/14 pb-5">
        <QasrEmblem tone="gold" size="sm" showWordmark />
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#f5f0e6]/25 text-[#f5f0e6] transition-colors hover:border-gold hover:text-gold"
        >
          <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Full-screen navigation" className="my-auto flex flex-col gap-2 py-8">
        {NAV_LINKS.map((link, idx) => {
          const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              style={{ animationDelay: `${idx * 45}ms` }}
              className={`animate-atelier-up flex items-baseline justify-between border-b border-[#f5f0e6]/10 py-3 font-display-serif text-[clamp(2rem,8vw,3.1rem)] leading-tight transition-colors ${
                active ? 'text-gold italic' : 'text-[#f5f0e6] hover:text-gold'
              }`}
            >
              <span>{link.label}</span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-linen">
                0{idx + 1}
              </span>
            </Link>
          );
        })}
        <Link
          href="/franchise"
          onClick={onClose}
          className="mt-6 inline-flex w-fit items-center gap-2 bg-gold px-6 py-3 font-mono text-[11px] font-medium tracking-[0.14em] text-obsidian uppercase"
        >
          <span>Partner With Us</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f0e6]/14 pt-5 font-mono text-[11px] tracking-[0.1em] text-linen uppercase">
        <a href={SITE.phoneHref} className="hover:text-gold">
          {SITE.phoneDisplay}
        </a>
        <div className="flex items-center gap-5">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold"
          >
            Instagram
          </a>
          <a
            href={SITE.instagramReelsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold"
          >
            Reels
          </a>
        </div>
      </div>
    </div>
  );
}
