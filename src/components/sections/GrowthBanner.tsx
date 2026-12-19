import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { ColorWipe } from '@/components/motion/ColorWipe';

export function GrowthBanner() {
  return (
    <section id="franchise" className="on-blue relative isolate bg-paper py-16 md:py-24">
      <ColorWipe className="bg-brand" />

      <div className="mx-auto max-w-[1280px] px-5 md:px-10 lg:px-[72px]">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="font-display text-[16px] font-bold tracking-[0.08em] text-sun uppercase sm:text-[18px] lg:text-[20px]">
              <ScrambleText text="Built for growth" />
            </p>
            <SplitHeading
              as="h2"
              lines={[
                ['GOOD', 'TASTE', 'KNOWS'],
                ['NO', 'BORDERS.'],
              ]}
              srOnlyText="GOOD TASTE KNOWS NO BORDERS."
              className="mt-3.5 max-w-[800px] font-display text-[clamp(2.75rem,6.25vw,5rem)] leading-[1.05] font-black text-cream uppercase"
            />
          </div>

          <div className="lg:mt-[31px]">
            <PillButton href="/contact" variant="white" className="w-[158px]">
              Enquire Now
            </PillButton>
          </div>
        </div>

        <p className="mt-4 max-w-[800px] text-[16px] leading-[1.6] text-white opacity-90">
          From our beginnings in India to our growing international presence, Qasr Laban is taking
          its own approach to dessert to new cities and countries. We are building a global dessert
          brand with a taste of its own.
        </p>
      </div>
    </section>
  );
}
