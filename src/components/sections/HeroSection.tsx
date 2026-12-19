import Image from 'next/image';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';

export function HeroSection() {
  return (
    <section className="relative isolate flex h-[clamp(580px,100svh,720px)] overflow-hidden bg-paper md:h-[clamp(640px,100svh,820px)] lg:h-[clamp(560px,100svh,800px)]">
      {/* Real hero photo */}
      <div className="absolute inset-x-0 top-0 -z-20 h-3/4 lg:inset-0 lg:h-auto">
        <Image
          src="/images/real/hero.png"
          alt="Qasr Laban pistachio milkshake, strawberry creme jar, mango pudding and a gold dessert box on a tiled table"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] motion-safe:animate-hero-zoom lg:object-[2.5%_center]"
        />
      </div>

      {/* Subtle royal-blue wash + desktop left scrim */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgba(1,93,230,0.05)]" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-10 hidden w-[60%] bg-gradient-to-r from-white/90 via-white/60 to-transparent lg:block"
      />

      {/* Bottom-aligned left text column */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-end px-5 pb-10 md:px-10 md:pb-[71px] lg:px-[72px]">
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
