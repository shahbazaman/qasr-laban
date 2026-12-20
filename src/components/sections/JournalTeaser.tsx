import { ArtPlate } from '@/components/ui/ArtPlate';
import { AtelierButton } from '@/components/ui/AtelierButton';

/**
 * ORIGINAL SECTION: Editorial Journal & Gallery teaser.
 */
export function JournalTeaser() {
  return (
    <section className="bg-alabaster py-20 text-espresso md:py-24">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-8 px-5 md:px-10 lg:grid-cols-12">
        <div className="grid grid-cols-1 border border-espresso/14 bg-ivory sm:grid-cols-12 lg:col-span-8">
          <div className="sm:col-span-5">
            <ArtPlate
              mood="cream"
              variant="rect"
              indexLabel="JOURNAL · 01"
              className="aspect-[4/3] h-full w-full sm:aspect-auto"
            />
          </div>
          <div className="flex flex-col justify-between p-7 sm:col-span-7 md:p-9">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-bronze uppercase">
                First-Timer&apos;s Guide · 2 Min Read
              </p>
              <h2 className="font-display-serif mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-espresso">
                What is laban dessert — and where should you start?
              </h2>
              <p className="mt-3 text-[14px] leading-[1.7] text-umber">
                From layered Koshari bowls to soaked chocolate cakes, a concise walkthrough for
                your first late-night stop.
              </p>
            </div>
            <div className="mt-7">
              <AtelierButton href="/blog/what-is-laban-dessert" tone="link-light">
                Read the Guide
              </AtelierButton>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between border border-espresso/14 bg-cardamom p-8 text-[#f5f0e6] lg:col-span-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-sage uppercase">
              Lookbook &amp; Archive
            </p>
            <h3 className="font-display-serif mt-3 text-[32px] leading-[1.06]">
              Explore our <em className="italic">dessert gallery</em> &amp; reels.
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[#f5f0e6]/80">
              Browse signature plated moods, seasonal drops, and behind-the-counter moments.
            </p>
          </div>
          <div className="mt-8">
            <AtelierButton href="/gallery" tone="link-dark">
              View Lookbook
            </AtelierButton>
          </div>
        </div>
      </div>
    </section>
  );
}
