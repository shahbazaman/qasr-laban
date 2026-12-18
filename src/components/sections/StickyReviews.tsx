import Image from 'next/image';
import { REVIEWS } from '@/data/reviews';

const PAIRS = [
  [REVIEWS[0], REVIEWS[1]],
  [REVIEWS[2], REVIEWS[3]],
  [REVIEWS[4], REVIEWS[5]],
];

function ReviewCard({ item }: { item: (typeof REVIEWS)[number] }) {
  return (
    <div className="group/tilt relative rounded-[36px]">
      <figure className="rounded-[36px] bg-paper p-6 shadow-[0_40px_80px_-30px_rgba(1,93,230,0.55)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 sm:p-8">
        <figcaption className="flex items-center gap-4">
          <span className="relative grid size-[72px] shrink-0 place-items-center sm:size-[84px]">
            <Image
              src="/svg/star-60-white.svg"
              alt=""
              width={84}
              height={84}
              className="absolute inset-0 size-full text-brand opacity-20"
              style={{
                filter:
                  'invert(22%) sepia(99%) saturate(3800%) hue-rotate(213deg) brightness(94%) contrast(103%)',
              }}
            />
            <span className="relative font-display text-[26px] font-black text-ink sm:text-[30px]">
              {item.initial}
            </span>
          </span>
          <span>
            <span className="block font-display text-[clamp(2.25rem,5vw,3.25rem)] leading-[0.9] font-black text-ink uppercase">
              {item.author}
            </span>
            <span className="mt-1 block font-display text-[14px] font-bold tracking-[0.14em] text-muted uppercase">
              <span className="sr-only">Rated {item.rating} out of 5</span>
              <span className="text-brand" aria-hidden="true">
                {'★★★★★'.slice(0, item.rating)}
              </span>
            </span>
          </span>
        </figcaption>
        <blockquote className="mt-5 font-display text-[clamp(1.35rem,2.4vw,1.75rem)] leading-[1.1] font-bold text-brand uppercase">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </figure>
    </div>
  );
}

export function StickyReviews() {
  return (
    <section id="testimonials" className="on-blue relative isolate overflow-clip bg-brand">
      {/* Sticky 3D stage */}
      <div className="sticky top-0 grid h-svh place-items-center [perspective:1400px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-[min(900px,130vw)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18),transparent_62%)]"
        />

        <p
          aria-hidden="true"
          className="col-start-1 row-start-1 flex overflow-clip font-display text-[clamp(5rem,23vw,21rem)] leading-[0.85] font-black tracking-[-0.02em] text-sun select-none"
        >
          {'REVIEWS'.split('').map((letter, idx) => (
            <span key={idx} className="inline-block">
              {letter}
            </span>
          ))}
        </p>

        {/* 3D tilted orbit ring */}
        <div
          aria-hidden="true"
          className="col-start-1 row-start-1 size-[clamp(280px,48vw,640px)] [transform:rotateX(72deg)] [transform-style:preserve-3d]"
        >
          <div className="animate-orbit relative size-full rounded-full border-[3px] border-white/70">
            <span className="absolute top-1/2 -left-2.5 size-5 -translate-y-1/2 rounded-full bg-sun shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
            <span className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rounded-full bg-white" />
          </div>
        </div>

        {/* 3D spinning double-sided brand seal */}
        <div
          aria-hidden="true"
          className="animate-coin-flip col-start-1 row-start-1 size-[clamp(140px,22vw,240px)] [transform-style:preserve-3d]"
        >
          <span className="absolute inset-0 grid place-items-center rounded-[32px] bg-white shadow-2xl [backface-visibility:hidden]">
            <span className="absolute inset-[5%] rounded-[26px] bg-brand" />
            <span className="absolute inset-[9%] rounded-[22px] bg-white" />
            <Image
              src="/images/real/logo.png"
              alt=""
              width={112}
              height={140}
              className="relative w-[56%] object-contain"
            />
          </span>
          <span className="absolute inset-0 grid [transform:rotateY(180deg)] place-items-center rounded-[32px] bg-white shadow-2xl [backface-visibility:hidden]">
            <span className="absolute inset-[5%] rounded-[26px] bg-brand" />
            <span className="absolute inset-[9%] rounded-[22px] bg-white" />
            <Image
              src="/images/real/logo.png"
              alt=""
              width={112}
              height={140}
              className="relative w-[56%] object-contain"
            />
          </span>
        </div>

        <span
          aria-hidden="true"
          className="absolute bottom-[12%] size-3 rounded-full bg-white"
        />
      </div>

      <h2 className="sr-only">Reviews from our guests</h2>

      <ul className="relative z-10 mx-auto -mt-[100svh] flex max-w-[1380px] flex-col gap-[22svh] px-5 pt-[78svh] pb-[32svh] sm:px-8 md:gap-[28svh] lg:px-12">
        {PAIRS.map(([left, right], rowIdx) => (
          <li key={rowIdx} className="flex flex-col gap-[16svh] md:grid md:grid-cols-2 md:gap-8">
            <div className="w-full max-w-[460px] self-start justify-self-start md:-rotate-2">
              <ReviewCard item={left} />
            </div>
            <div className="w-full max-w-[460px] self-end justify-self-end md:mt-16 md:rotate-2">
              <ReviewCard item={right} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
