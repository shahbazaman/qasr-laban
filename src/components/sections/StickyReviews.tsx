import { Star } from 'lucide-react';
import { REVIEWS } from '@/data/reviews';
import { StarburstIcon } from '@/components/ui/StarburstIcon';

const PAIRS = [
  [REVIEWS[0], REVIEWS[1]],
  [REVIEWS[2], REVIEWS[3]],
  [REVIEWS[4], REVIEWS[5]],
];

export function StickyReviews() {
  return (
    <section
      aria-label="Customer reviews"
      className="on-blue relative bg-brand text-white"
    >
      {/* Pinned background wordmark + spinning seal */}
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16)_0%,rgba(1,93,230,0)_60%)]"
        />
        <p
          aria-hidden="true"
          className="font-display-cond pointer-events-none select-none bg-gradient-to-b from-white via-white/80 to-transparent bg-clip-text leading-none text-transparent"
          style={{ fontSize: 'clamp(5.5rem, 19vw, 17rem)' }}
        >
          Reviews
        </p>

        {/* Orbit ring + spinning starburst seal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52"
        >
          <div className="animate-orbit absolute inset-0 rounded-full border border-white/30">
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.95)]" />
          </div>
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-brand shadow-2xl">
            <StarburstIcon size={44} className="animate-star-cw text-brand" />
          </div>
        </div>
      </div>

      {/* Foreground scrolling pairs of tilted review cards */}
      <div className="relative z-10 mx-auto -mt-[82vh] max-w-[1280px] space-y-24 px-5 pb-32 md:-mt-[75vh] md:space-y-36 md:px-10 md:pb-44">
        {PAIRS.map(([left, right], rowIdx) => (
          <div
            key={rowIdx}
            className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start md:gap-20"
          >
            <article className="rounded-[28px] border border-brand/15 bg-white p-7 text-brand shadow-[0_24px_60px_rgba(0,22,74,0.28)] transition-transform duration-500 hover:rotate-0 md:-rotate-2 md:p-9">
              <div className="flex items-center gap-1" aria-label="Rated 5 out of 5">
                {Array.from({ length: left.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-brand text-brand" aria-hidden="true" />
                ))}
                <span className="ml-2 text-[11px] font-bold tracking-[0.12em] text-brand/70 uppercase">
                  Rated {left.rating} out of 5
                </span>
              </div>
              <blockquote className="font-display-cond mt-5 text-2xl leading-[1.15] text-brand md:text-[30px]">
                &ldquo;{left.quote}&rdquo;
              </blockquote>
              <p className="mt-6 text-xs font-bold tracking-[0.14em] text-brand/75 uppercase">
                {left.author} · {left.city}
              </p>
            </article>

            <article className="rounded-[28px] border border-brand/15 bg-white p-7 text-brand shadow-[0_24px_60px_rgba(0,22,74,0.28)] transition-transform duration-500 hover:rotate-0 md:mt-20 md:rotate-2 md:p-9">
              <div className="flex items-center gap-1" aria-label="Rated 5 out of 5">
                {Array.from({ length: right.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-brand text-brand" aria-hidden="true" />
                ))}
                <span className="ml-2 text-[11px] font-bold tracking-[0.12em] text-brand/70 uppercase">
                  Rated {right.rating} out of 5
                </span>
              </div>
              <blockquote className="font-display-cond mt-5 text-2xl leading-[1.15] text-brand md:text-[30px]">
                &ldquo;{right.quote}&rdquo;
              </blockquote>
              <p className="mt-6 text-xs font-bold tracking-[0.14em] text-brand/75 uppercase">
                {right.author} · {right.city}
              </p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
