import { ArabicWatermark } from '@/components/ui/ArabicWatermark';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PillButton } from '@/components/ui/PillButton';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  cta?: { label: string; href: string };
}

export function PageHero({ eyebrow, title, subtitle, breadcrumbs, cta }: PageHeroProps) {
  return (
    <section className="on-blue relative overflow-hidden bg-brand pt-36 pb-16 text-white md:pt-44 md:pb-24">
      <ArabicWatermark className="-right-6 -bottom-10 md:right-8 md:-bottom-12" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} variant="dark" />}
        {eyebrow && (
          <p className="mb-3 text-xs font-bold tracking-[0.14em] text-white/85 uppercase">
            {eyebrow}
          </p>
        )}
        <h1
          className="font-display-cond max-w-4xl animate-rise leading-[0.98] text-white"
          style={{ fontSize: 'clamp(3rem, 7vw, 5.75rem)' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl animate-rise text-[17px] leading-relaxed text-white/90 md:text-[20px]">
            {subtitle}
          </p>
        )}
        {cta && (
          <div className="mt-8 animate-rise">
            <PillButton href={cta.href} variant="white">
              {cta.label}
            </PillButton>
          </div>
        )}
      </div>
    </section>
  );
}
