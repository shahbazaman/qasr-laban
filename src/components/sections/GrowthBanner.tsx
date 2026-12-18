import { PillButton } from '@/components/ui/PillButton';
import { RevealBlock } from '@/components/motion/RevealBlock';

export function GrowthBanner() {
  return (
    <section className="bg-white pt-6 pb-8">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <RevealBlock>
          <div className="on-blue rounded-t-[36px] rounded-b-3xl bg-brand p-8 text-white md:rounded-t-[44px] md:p-14">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-white/85 uppercase">
                  Built for Growth
                </p>
                <h2
                  className="font-display-cond mt-2 leading-[1.02] text-white"
                  style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)' }}
                >
                  Good Taste Knows
                  <br />
                  No Borders.
                </h2>
              </div>
              <PillButton href="/contact" variant="white">
                Enquire Now
              </PillButton>
            </div>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-white/90 md:text-[18px]">
              With scalable cold-chain operations, compact store footprints, and unmistakable
              brand recall, we are expanding steadily across vibrant Indian hubs and international
              high streets.
            </p>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
