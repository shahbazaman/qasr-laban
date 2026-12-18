import Image from 'next/image';
import { DIFFERENTIATORS } from '@/data/pages';
import { RevealBlock } from '@/components/motion/RevealBlock';
import { ScrambleText } from '@/components/motion/ScrambleText';

export function DifferentiatorsSection() {
  const [c1, c2, c3, c4] = DIFFERENTIATORS.items;

  const renderCard = (item: (typeof DIFFERENTIATORS.items)[number], extra = '') => (
    <article
      className={`rounded-3xl border border-brand/20 bg-white p-6 shadow-[0_18px_46px_rgba(1,93,230,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-brand md:p-7 ${extra}`}
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand/30 text-xs font-bold text-brand">
        {item.number}
      </span>
      <h3 className="font-display-cond mt-4 text-2xl leading-[1.08] text-brand md:text-[28px]">
        {item.title}
      </h3>
      <p className="mt-2.5 text-[14px] leading-relaxed text-brand/85 md:text-[15px]">{item.body}</p>
    </article>
  );

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* Subtle ambient accent ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/10"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
            <ScrambleText text={DIFFERENTIATORS.eyebrow} />
          </p>
          <RevealBlock>
            <h2
              className="font-display-cond mt-3 leading-[1.02] text-brand"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)' }}
            >
              {DIFFERENTIATORS.heading}
            </h2>
          </RevealBlock>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-brand/85 md:text-[18px]">
            {DIFFERENTIATORS.subtitle}
          </p>
        </div>

        {/* Desktop floating staggered layout */}
        <div className="mt-14 hidden grid-cols-12 items-center gap-8 lg:grid">
          <div className="col-span-4 space-y-10">
            <RevealBlock delayMs={60}>{renderCard(c1)}</RevealBlock>
            <RevealBlock delayMs={140}>{renderCard(c3, 'translate-x-4')}</RevealBlock>
          </div>

          <div className="col-span-4 flex justify-center">
            <RevealBlock>
              <div className="relative w-[320px] -rotate-2 overflow-hidden rounded-[32px] border border-brand/20 bg-brand-soft shadow-[0_26px_64px_rgba(1,93,230,0.16)] transition-transform duration-500 hover:rotate-0">
                <Image
                  src={DIFFERENTIATORS.image}
                  alt={DIFFERENTIATORS.imageAlt}
                  width={640}
                  height={800}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </RevealBlock>
          </div>

          <div className="col-span-4 space-y-10">
            <RevealBlock delayMs={100}>{renderCard(c2, '-translate-x-4')}</RevealBlock>
            <RevealBlock delayMs={180}>{renderCard(c4)}</RevealBlock>
          </div>
        </div>

        {/* Tablet & Mobile vertical stack */}
        <div className="mt-12 flex flex-col items-center gap-6 lg:hidden">
          <div className="relative w-full max-w-[360px] overflow-hidden rounded-[28px] border border-brand/20 bg-brand-soft shadow-lg">
            <Image
              src={DIFFERENTIATORS.image}
              alt={DIFFERENTIATORS.imageAlt}
              width={640}
              height={800}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
            {DIFFERENTIATORS.items.map((item) => (
              <div key={item.number}>{renderCard(item)}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
