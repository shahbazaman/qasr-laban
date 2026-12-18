import Image from 'next/image';
import { PillButton } from '@/components/ui/PillButton';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white bg-laban-grid pt-24 pb-8 lg:min-h-[700px] lg:pt-24 lg:pb-10">
      {/* Warm subtle ambient top-right glow matching studio hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full bg-[#f2dcc6]/35 blur-3xl"
      />

      {/* Seamless full-bleed desktop visual */}
      <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-0">
        <Image
          src="/images/hero.svg"
          alt="Creamy pistachio shake, signature dessert jar, and mango pudding placeholder visual"
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-right"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-stretch px-5 md:px-10 lg:min-h-[600px] lg:flex-row lg:items-center lg:gap-10">
        {/* Centered mobile/tablet visual */}
        <div className="relative -mx-5 mb-4 aspect-[820/520] w-[calc(100%+2.5rem)] overflow-hidden md:-mx-10 md:w-[calc(100%+5rem)] lg:hidden">
          <Image
            src="/images/hero-mobile.svg"
            alt="Creamy pistachio shake, signature dessert jar, and mango pudding placeholder visual"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 820px"
            className="animate-hero-zoom object-contain object-center"
          />
        </div>

        {/* Left Text Column */}
        <div className="relative z-10 max-w-[580px] animate-rise">
          <h1
            className="font-display-cond leading-[1.02] text-brand lg:leading-[1.06]"
            style={{
              fontSize: 'clamp(3rem, 7.2vw, 6rem)',
            }}
          >
            India&apos;s
            <br className="hidden lg:block" /> Favourite
            <br /> Laban
          </h1>
          <p className="mt-5 max-w-[440px] text-[18px] leading-[1.55] font-medium text-brand/90 md:text-[20px]">
            Creamy puddings, rich soaked cakes, and cold-spun thick shakes crafted fresh for joyful
            sharing every day.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PillButton href="/franchise#enquiry" variant="blue">
              Enquire Now
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
