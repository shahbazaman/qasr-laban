import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_LINKS, LEGAL_LINKS, SITE } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';

export function FooterStorefront() {
  return (
    <footer
      id="your-city"
      className="on-blue relative isolate flex min-h-[820px] flex-col overflow-hidden bg-brand lg:h-[925px] lg:min-h-0"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 origin-bottom">
          <Image
            src="/images/real/cta-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_100%] lg:origin-bottom-right lg:scale-[1.028] lg:object-[70%_100%]"
          />
        </div>
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px]" aria-hidden="true" />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[247px] bg-gradient-to-b from-transparent to-black"
      />

      {/* Centered top CTA block */}
      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center px-5 pt-[120px] text-center text-cream md:px-10 lg:pt-[95px]">
        <SplitHeading
          as="h2"
          lines={[
            ['Something', 'sweet'],
            ['on', 'your', 'mind?'],
          ]}
          srOnlyText="Something sweet on your mind?"
          className="font-display font-black text-[clamp(3rem,6.875vw,5.5rem)] leading-[1.05] text-white uppercase"
        />
        <p className="mt-[3px] max-w-[519px] text-[18px] leading-6 text-white">
          We&apos;d love to hear from you.
        </p>
        <div className="mt-6">
          <PillButton href="/contact" variant="white" className="gap-3">
            Enquire Now
          </PillButton>
        </div>
      </div>

      {/* Bottom pinned navigation bar */}
      <div className="mx-auto mt-auto w-full max-w-[1280px] px-5 pb-10 md:px-10 lg:px-[72px]">
        <Image src="/svg/line.svg" alt="" width={1121} height={1} className="h-px w-full" />

        <div className="mt-[23px] flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" aria-label={`${SITE.name} home`} className="-ml-0.5 w-fit">
            <BrandLogo variant="white" size="md" />
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-[29px] gap-y-3 text-[12px] font-medium text-white uppercase">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-[38px] flex flex-col-reverse gap-6 sm:grid sm:grid-cols-2 sm:items-center">
          <div className="-ml-px flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-white">
            <p>{SITE.copyright}</p>
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="opacity-80 underline-offset-4 hover:opacity-100 hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <ul className="flex gap-4 sm:justify-self-end">
            {SITE.socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-8 place-items-center rounded-2xl bg-white text-brand transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Image
                    src={`/svg/${s.key}.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
