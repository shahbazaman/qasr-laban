import { Breadcrumbs, type Crumb } from '@/components/ui/Breadcrumbs';
import { AtelierButton } from '@/components/ui/AtelierButton';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs: Crumb[];
  cta?: { label: string; href: string };
}

/** Shared Obsidian architectural subpage header. */
export function PageHero({ eyebrow, title, subtitle, breadcrumbs, cta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#f5f0e6]/12 bg-obsidian pt-32 pb-16 text-[#f5f0e6] md:pt-40 md:pb-24">
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      {/* Quiet architectural arch motif */}
      <svg
        viewBox="0 0 260 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-0 hidden h-[85%] w-auto opacity-15 md:block lg:right-16"
      >
        <path
          d="M20 320V142C20 68 130 20 130 20C130 20 240 68 240 142V320"
          stroke="#dfb15b"
          strokeWidth="1.2"
        />
        <path
          d="M58 320V152C58 98 130 62 130 62C130 62 202 98 202 152V320"
          stroke="#dfb15b"
          strokeWidth="0.9"
          strokeDasharray="4 8"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 md:px-10">
        <Breadcrumbs items={breadcrumbs} variant="dark" />
        <p className="mt-4 font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display-serif mt-3 max-w-4xl text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.98] font-normal text-[#f5f0e6]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.68] text-linen md:text-[18px]">
            {subtitle}
          </p>
        )}
        {cta && (
          <div className="mt-8">
            <AtelierButton href={cta.href} tone="gold">
              {cta.label}
            </AtelierButton>
          </div>
        )}
        <div className="animate-atelier-line mt-10 h-px w-24 bg-gold/60" aria-hidden="true" />
      </div>
    </section>
  );
}
