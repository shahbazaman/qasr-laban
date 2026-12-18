import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_LINKS, LEGAL_LINKS, SITE } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { PillButton } from '@/components/ui/PillButton';
import { SocialIcon } from '@/components/ui/SocialIcons';

export function FooterStorefront() {
  return (
    <footer
      id="your-city"
      className="on-blue relative flex min-h-[820px] flex-col justify-between overflow-hidden bg-brand text-white lg:h-[925px]"
    >
      <Image
        src="/images/cta-storefront.svg"
        alt="Flagship dessert storefront dusk placeholder illustration"
        fill
        sizes="100vw"
        className="object-cover object-bottom"
        priority={false}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand/55 via-brand/25 to-[#011230]/80"
      />

      {/* Centered CTA block */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-5 pt-28 pb-16 text-center md:px-10">
        <h2
          className="font-display-cond max-w-4xl leading-[1.05] text-white lg:leading-[1.12]"
          style={{ fontSize: 'clamp(3rem, 6.875vw, 5.5rem)' }}
        >
          Something Sweet
          <br />
          On Your Mind?
        </h2>
        <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/90 md:text-[19px]">
          Planning a franchise enquiry, sharing feedback, or locating the closest counter? Start a
          conversation with our team today.
        </p>
        <div className="mt-8">
          <PillButton href="/franchise#enquiry" variant="white">
            Enquire Now
          </PillButton>
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-10 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/25 pt-7 md:flex-row md:items-center">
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
