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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastY = useRef(0);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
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
        className="fixed inset-x-0 top-6 z-50 flex justify-center px-4 motion-safe:animate-drop"
      >
        <div
          className={cn(
            'relative w-full max-w-[749px] transition-all duration-500 ease-[var(--ease-out-expo)] lg:max-w-[840px]',
            hidden ? 'pointer-events-none -translate-y-[160%] opacity-0' : 'translate-y-0 opacity-100'
          )}
        >
          <div className="relative flex h-[68px] items-center rounded-full border-2 border-brand bg-paper pr-3 pb-1 pl-[21px] backdrop-blur-[10px]">
            <Link
              href="/"
              aria-label={`${SITE.name} home`}
              className="mt-1 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <BrandLogo variant="blue" size="md" />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="ml-[26px] hidden items-center gap-5 pt-1.5 text-[14px] lg:flex"
            >
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative whitespace-nowrap py-1 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 after:ease-[var(--ease-out-expo)] hover:text-brand hover:after:scale-x-100',
                      active ? 'font-bold text-brand' : 'font-normal text-ink'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-1 ml-auto flex items-center gap-2.5">
              <div className="hidden sm:block">
                <PillButton
                  href={HEADER_CTA.href}
                  variant="blue"
                  className="w-[158px]"
                  labelClassName="text-[14px] font-semibold"
                >
                  {HEADER_CTA.label}
                </PillButton>
              </div>
              <button
                ref={menuBtnRef}
                type="button"
                onClick={() => setDrawerOpen((prev) => !prev)}
                aria-expanded={drawerOpen}
                aria-label="Open navigation menu"
                className="inline-flex size-11 items-center justify-center rounded-full bg-brand text-white transition-transform duration-150 hover:bg-brand-deep active:scale-95 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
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
