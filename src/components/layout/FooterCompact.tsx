import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_LINKS, LEGAL_LINKS, SITE } from '@/data/site';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function FooterCompact() {
  return (
    <footer className="on-blue bg-brand text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 pt-14 pb-10 md:px-10 lg:px-[72px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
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

        <Image
          src="/svg/line.svg"
          alt=""
          width={1121}
          height={1}
          className="mt-8 h-px w-full opacity-40"
        />

        <div className="mt-7 flex flex-col-reverse gap-6 sm:grid sm:grid-cols-2 sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-white/90">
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
