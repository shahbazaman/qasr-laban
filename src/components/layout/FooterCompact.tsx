import Link from 'next/link';
import { FOOTER_LINKS, LEGAL_LINKS, SITE } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SocialIcon } from '@/components/ui/SocialIcons';

export function FooterCompact() {
  return (
    <footer className="on-blue bg-brand text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 pt-16 pb-10 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/25 pb-8 md:flex-row md:items-center">
          <Link href="/" aria-label={`${SITE.name} home`}>
            <BrandLogo variant="white" size="md" />
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-semibold tracking-[0.06em] text-white uppercase transition-opacity hover:opacity-75"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/85">
            <span>{SITE.copyright}</span>
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {SITE.socials.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand transition-transform duration-300 hover:-translate-y-0.5 hover:bg-brand-soft"
              >
                <SocialIcon name={s.key} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
