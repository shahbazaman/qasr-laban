import { LABAN_INTRO } from '@/data/pages';
import { RevealBlock } from '@/components/motion/RevealBlock';

export function WhatIsLabanSection() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto max-w-[1280px] space-y-5 px-5 md:px-10">
        {/* Solid blue hero banner */}
        <RevealBlock>
          <div className="on-blue grid grid-cols-1 gap-6 rounded-3xl bg-brand p-8 text-white md:p-12 lg:grid-cols-12 lg:items-center">
            <h2
              className="font-display-cond leading-[1] text-white lg:col-span-5"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}
            >
              {LABAN_INTRO.heading}
            </h2>
            <p className="text-[16px] leading-[1.65] text-white/95 md:text-[18px] lg:col-span-7">
              {LABAN_INTRO.body}
            </p>
          </div>
        </RevealBlock>

        {/* Purpose / Mission / Vision */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LABAN_INTRO.cards.map((card, i) => (
            <RevealBlock key={card.number} delayMs={i * 70}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-brand/25 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_14px_34px_rgba(1,93,230,0.08)] md:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-brand/70 uppercase">
                    <span>{card.number}</span>
                    <span className="h-px w-6 bg-brand/30 transition-all group-hover:w-10 group-hover:bg-brand" />
                  </span>
                  <h3 className="font-display-cond mt-4 text-[26px] leading-tight text-brand lg:text-[34px]">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-brand/85">{card.body}</p>
              </article>
            </RevealBlock>
          ))}
        </div>

        {/* Our Pillars bar */}
        <RevealBlock delayMs={120}>
          <div className="flex flex-col gap-5 rounded-3xl border border-brand/25 bg-white px-7 py-6 md:px-9 lg:flex-row lg:items-center lg:justify-between">
            <h3 className="font-display-cond shrink-0 text-2xl tracking-[0.04em] text-brand md:text-3xl">
              {LABAN_INTRO.pillarsLabel}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {LABAN_INTRO.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="rounded-full border border-brand/35 px-4 py-2 text-xs font-semibold tracking-[0.06em] text-brand uppercase transition-colors hover:border-brand hover:bg-brand hover:text-white md:text-[13px]"
                >
                  {pillar}
                </li>
              ))}
            </ul>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
