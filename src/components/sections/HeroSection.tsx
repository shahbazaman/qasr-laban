import Image from 'next/image';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';

/** Shared responsive hero height so the sticky background and slide-over text layers align exactly. */
export const HERO_HEIGHT_CLASS =
  'h-[clamp(580px,100svh,720px)] md:h-[clamp(640px,100svh,820px)] lg:h-[clamp(560px,100svh,800px)]';

export const HERO_OVERLAP_CLASS =
  '-mt-[clamp(580px,100svh,720px)] md:-mt-[clamp(640px,100svh,820px)] lg:-mt-[clamp(560px,100svh,800px)]';

/** Layer 1 (Bottom): Fixed/sticky hero background image layer that stays pinned while scrolling. */
export function HeroBackground() {
  return (
    <div
      className={`sticky top-0 z-0 w-full overflow-hidden bg-paper ${HERO_HEIGHT_CLASS}`}
    >
      <div className="absolute inset-x-0 top-0 h-3/4 lg:inset-0 lg:h-auto">
        <Image
          src="/images/real/hero.png"
          alt="Qasr Laban pistachio milkshake, strawberry creme jar, mango pudding and a gold dessert box on a tiled table"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] motion-safe:animate-hero-zoom lg:object-[2.5%_center]"
        />
      </div>

      {/* Subtle royal-blue wash */}
      <div aria-hidden="true" className="absolute inset-0 bg-[rgba(1,93,230,0.05)]" />
    </div>
  );
}

/** Layer 2 (Top): Scrolling hero text layer that overlaps above the fixed background image. */
export function HeroSection() {
  return (
    <section
      className={`relative isolate flex overflow-hidden ${HERO_HEIGHT_CLASS}`}
    >
      {/* Desktop left readability scrim moves smoothly with the text layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[60%] bg-gradient-to-r from-white/90 via-white/60 to-transparent lg:block"
      />

      {/* Mobile bottom fade keeps copy crisp while sliding over the pinned photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[58%] bg-gradient-to-t from-white via-white/90 to-transparent lg:hidden"
      />

      {/* Bottom-aligned left text column */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-end px-5 pb-12 md:px-10 md:pb-[76px] lg:px-[72px]">
        <SplitHeading
          as="h1"
          immediate
          maxLgInlineFirstTwo
          lines={[["India's"], ['Favourite'], ['Laban']]}
          srOnlyText="India's Favourite Laban"
          className="font-display font-black text-[length:calc((100vw-2.5rem)/7.2)] leading-[1.05] text-brand uppercase md:text-[length:min(calc((100vw-5rem)/7.2),6rem)] lg:text-[clamp(2.625rem,7.5vw,6rem)] lg:leading-[1.2]"
        />

        <p className="mt-6 max-w-[440px] text-[18px] leading-[1.5] font-medium text-ink md:text-[20px]">
          Creamy puddings, rich cakes and thick shakes. There&apos;s always room for a little more.
        </p>

        <div className="mt-[26px] [animation-delay:500ms] motion-safe:animate-rise">
          <PillButton href="/contact" variant="blue" className="w-[158px]">
            Enquire Now
          </PillButton>
        </div>
      </div>
    </section>
  );
}
