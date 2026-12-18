'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { HEADER_CTA, NAV_LINKS, SITE } from '@/data/site';
import { cn } from '@/lib/cn';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { PillButton } from '@/components/ui/PillButton';
import { MobileNavDrawer } from './MobileNavDrawer';

export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastY = useRef(0);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (drawerOpen) {
        setHidden(false);
        return;
      }
      if (y > 180 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y < 120) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [drawerOpen]);

  return (
    <>
      <header
        data-site-header
        className={cn(
          'fixed top-6 right-0 left-0 z-50 px-4 transition-all duration-500 ease-[var(--ease-out-expo)]',
          hidden ? 'pointer-events-none -translate-y-[165%] opacity-0' : 'translate-y-0 opacity-100'
        )}
      >
        <div
          className={cn(
            'mx-auto flex h-[68px] w-full max-w-[1040px] items-center justify-between gap-4 rounded-full border border-brand bg-white/95 pr-2.5 pl-5 backdrop-blur-md transition-shadow duration-300',
            scrolled ? 'shadow-[0_12px_36px_rgba(1,93,230,0.14)]' : 'shadow-[0_4px_20px_rgba(1,93,230,0.06)]'
          )}
        >
          <Link
            href="/"
            aria-label={`${SITE.name} home`}
            className="shrink-0 rounded-full focus-visible:outline-offset-4"
          >
            <BrandLogo variant="blue" size="md" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'nav-link-underline text-[14px] whitespace-nowrap text-brand transition-opacity hover:opacity-85',
                    active ? 'font-bold' : 'font-normal'
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <PillButton href={HEADER_CTA.href} variant="blue">
                {HEADER_CTA.label}
              </PillButton>
            </div>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-deep lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        pathname={pathname}
        triggerRef={menuBtnRef}
      />
    </>
  );
}
