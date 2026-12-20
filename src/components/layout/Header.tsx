'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { SITE } from '@/data/site';
import { cn } from '@/lib/cn';
import { QasrEmblem } from '@/components/ui/QasrEmblem';
import { MobileNavDrawer } from './MobileNavDrawer';

const LEFT_LINKS = [
  { label: 'Our Craft', href: '/about-us' },
  { label: 'Menu', href: '/products' },
  { label: 'Lounges', href: '/stores' },
] as const;

const RIGHT_LINKS = [
  { label: 'Journal', href: '/blog' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header
        data-site-header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-palace)]',
          scrolled
            ? 'border-b border-[#f5f0e6]/12 bg-obsidian/92 py-3.5 backdrop-blur-md'
            : 'border-b border-[#f5f0e6]/8 bg-obsidian/55 py-5 backdrop-blur-sm'
        )}
      >
        <div className="mx-auto grid max-w-[1380px] grid-cols-3 items-center px-5 md:px-10">
          {/* Left split nav (desktop) / Menu button (mobile) */}
          <div className="flex items-center">
            <nav aria-label="Primary left navigation" className="hidden items-center gap-7 lg:flex">
              {LEFT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200',
                    isActive(link.href)
                      ? 'text-gold'
                      : 'text-[#f5f0e6]/78 hover:text-gold'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="atelier-overlay-menu"
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#f5f0e6]/25 text-[#f5f0e6] transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Center architectural emblem + wordmark */}
          <div className="flex justify-center">
            <Link
              href="/"
              aria-label={`${SITE.name} home`}
              className="inline-flex items-center focus-visible:outline-gold"
            >
              <QasrEmblem tone="gold" size="sm" showWordmark />
            </Link>
          </div>

          {/* Right split nav + Partner CTA */}
          <div className="flex items-center justify-end gap-7">
            <nav aria-label="Primary right navigation" className="hidden items-center gap-7 lg:flex">
              {RIGHT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-200',
                    isActive(link.href)
                      ? 'text-gold'
                      : 'text-[#f5f0e6]/78 hover:text-gold'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/franchise"
              className="hidden items-center border border-gold/70 bg-gold/10 px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-gold uppercase transition-colors duration-300 hover:bg-gold hover:text-obsidian sm:inline-flex"
            >
              Partner
            </Link>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        returnFocusRef={menuBtnRef}
      />
    </>
  );
}
