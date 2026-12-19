import { ArabicWatermark } from '@/components/ui/ArabicWatermark';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PillButton } from '@/components/ui/PillButton';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { SplitHeading } from '@/components/motion/SplitHeading';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  cta?: { label: string; href: string };
}

export function PageHero({ eyebrow, title, subtitle, breadcrumbs, cta }: PageHeroProps) {
  const titleWords = title.trim().split(/\s+/);

  return (
    <section className="on-blue relative overflow-hidden bg-brand pt-36 pb-16 text-white md:pt-44 md:pb-24">
      <ArabicWatermark className="-right-6 -bottom-10 motion-safe:animate-[calligraphy-in_1.6s_var(--ease-out-expo)_both] md:right-8 md:-bottom-12" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-10 lg:px-[72px]">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} variant="dark" />}
        {eyebrow && (
          <p className="mb-3 font-display text-[15px] font-bold tracking-[0.12em] text-white/85 uppercase">
            <ScrambleText text={eyebrow} />
          </p>
        )}
        <SplitHeading
          as="h1"
          immediate
          lines={[titleWords]}
          srOnlyText={title}
          className="font-display max-w-4xl text-[clamp(3rem,7vw,5.75rem)] leading-[0.98] font-black text-white uppercase"
        />
        {subtitle && (
          <p className="mt-5 max-w-2xl motion-safe:animate-rise text-[17px] leading-relaxed text-white/90 md:text-[20px]">
            {subtitle}
          </p>
        )}
        {cta && (
          <div className="mt-8 motion-safe:animate-rise [animation-delay:280ms]">
            <PillButton href={cta.href} variant="white">
              {cta.label}
            </PillButton>
          </div>
        )}
      </div>
    </section>
  );
}
