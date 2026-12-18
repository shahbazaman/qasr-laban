import Image from 'next/image';
import { DIFFERENTIATORS } from '@/data/pages';
import { RevealBlock } from '@/components/motion/RevealBlock';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { SplitHeading } from '@/components/motion/SplitHeading';

export function DifferentiatorsSection() {
  const [c1, c2, c3, c4] = DIFFERENTIATORS.items;

  const cardEl = (item: (typeof DIFFERENTIATORS.items)[number], extra = '') => (
    <article
      className={`group rounded-[28px] border border-line-soft bg-white p-7 shadow-[0_30px_60px_-24px_rgba(1,93,230,0.28)] transition-[translate,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-brand ${extra}`}
    >
      <span className="grid size-10 place-items-center rounded-full bg-brand font-display text-[15px] font-black text-white">
        {item.number}
      </span>
      <h3 className="mt-5 font-display text-[24px] leading-[1.25] font-extrabold text-brand uppercase">
        {item.title}
      </h3>
      <p className="mt-2.5 text-[15px] leading-[1.6] text-muted">{item.body}</p>
    </article>
  );

  return (
    <section id="craft" className="relative isolate overflow-hidden bg-paper py-16 sm:py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[35%] left-1/2 -z-10 size-[min(900px,120vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(1,93,230,0.08),transparent_65%)]"
      />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-[72px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <p className="font-display text-[15px] font-bold tracking-[0.08em] text-brand uppercase sm:text-[18px] lg:text-[20px]">
            <ScrambleText text={DIFFERENTIATORS.eyebrow} />
          </p>
          <SplitHeading
            as="h2"
            lines={[
              ['ONE', 'FAMILIAR'],
              ['TASTE,', 'REIMAGINED'],
            ]}
            srOnlyText={DIFFERENTIATORS.heading}
            className="mt-3.5 font-display text-[clamp(2.5rem,9vw,5rem)] leading-[0.95] font-black text-brand uppercase"
          />
          <p className="mt-5 max-w-[564px] text-[15px] leading-[1.6] text-muted sm:text-[16px]">
            {DIFFERENTIATORS.subtitle}
          </p>
        </div>

        {/* Desktop floating tilted composition */}
        <div className="relative mt-12 flex flex-col items-center gap-6 sm:mt-14 md:gap-8 lg:mt-10 lg:block lg:h-[780px]">
          {/* Decorative shapes from captured DOM */}
          <div aria-hidden="true" className="pointer-events-none absolute top-[2%] right-[22%] hidden w-12 lg:block">
            <Image
              src="/svg/marquee-star.svg"
              alt=""
              width={48}
              height={48}
              className="size-12 text-brand/25 motion-safe:animate-star-cw"
            />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-[14%] bottom-[12%] hidden w-20 lg:block">
            <Image
              src="/svg/marquee-star.svg"
              alt=""
              width={80}
              height={80}
              className="size-20 text-brand/15 motion-safe:animate-star-ccw"
            />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute top-[44%] left-[30%] hidden size-16 lg:block">
            <span className="block size-full rounded-full border-[3px] border-brand/40" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-[34%] bottom-[30%] hidden size-3 lg:block">
            <span className="block size-full rounded-full bg-brand" />
          </div>

          {/* Center tilted hero photo */}
          <div className="relative z-10 w-full max-w-[400px] lg:absolute lg:top-[8%] lg:left-1/2 lg:-ml-[190px] lg:w-[380px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] border-8 border-white bg-mist transition-transform duration-700 ease-[var(--ease-out-expo)] hover:rotate-0 lg:-rotate-3 lg:shadow-[0_40px_80px_-30px_rgba(1,93,230,0.35)]">
              <Image
                src={DIFFERENTIATORS.image}
                alt={DIFFERENTIATORS.imageAlt}
                fill
                sizes="(max-width: 1024px) 400px, 380px"
                className="object-cover"
              />
            </div>
          </div>

          {/* 4 Staggered floating cards on desktop */}
          <div className="hidden lg:block">
            <div className="absolute top-[10%] left-0 z-20 w-[320px]">
              <RevealBlock delayMs={70}>{cardEl(c1)}</RevealBlock>
            </div>
            <div className="absolute top-[14%] right-0 z-20 w-[320px]">
              <RevealBlock delayMs={140}>{cardEl(c2)}</RevealBlock>
            </div>
            <div className="absolute bottom-[6%] left-[3%] z-20 w-[330px]">
              <RevealBlock delayMs={210}>{cardEl(c3)}</RevealBlock>
            </div>
            <div className="absolute right-[2%] bottom-[8%] z-20 w-[320px]">
              <RevealBlock delayMs={280}>{cardEl(c4)}</RevealBlock>
            </div>
          </div>

          {/* Tablet / Mobile grid */}
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:hidden">
            {DIFFERENTIATORS.items.map((item) => (
              <div key={item.number}>{cardEl(item)}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
