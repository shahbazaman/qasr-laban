import Image from 'next/image';
import { LABAN_INTRO } from '@/data/pages';
import { RevealBlock } from '@/components/motion/RevealBlock';
import { ScrambleText } from '@/components/motion/ScrambleText';

export function WhatIsLabanSection() {
  return (
    <section id="about" className="overflow-x-clip bg-paper pt-10 pb-16 md:pb-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 lg:px-[72px]">
        {/* Solid Royal-Blue "What is Laban?" Banner */}
        <RevealBlock>
          <div className="on-blue grid gap-6 rounded-[28px] bg-brand p-8 text-white transition-[translate] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 md:p-12 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-14">
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-none font-black uppercase">
              {LABAN_INTRO.heading}
            </h2>
            <p className="font-grotesque text-[clamp(1.125rem,1.9vw,1.5rem)] leading-[1.45] font-bold tracking-[-0.01em] text-white">
              {LABAN_INTRO.body}
            </p>
          </div>
        </RevealBlock>

        {/* 01 Purpose / 02 Mission / 03 Vision */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {LABAN_INTRO.cards.map((card, i) => (
            <RevealBlock key={card.number} delayMs={i * 70} className="h-full">
              <div className="group flex h-full flex-col rounded-[28px] border border-line bg-white p-7 transition-[translate,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-brand md:p-8">
                <span className="grid size-11 place-items-center rounded-full bg-brand font-display text-[16px] font-black text-white">
                  {card.number}
                </span>
                <h2 className="mt-6 font-display text-[30px] leading-none font-extrabold text-brand uppercase lg:text-[34px]">
                  {card.title}
                </h2>
                <p className="mt-4 text-[16px] leading-[1.6] text-muted">{card.body}</p>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Our Pillars */}
        <RevealBlock delayMs={120} className="mt-6">
          <div className="flex flex-col gap-5 rounded-[20px] border border-line bg-mist p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-display text-[24px] font-extrabold text-brand uppercase">
              <ScrambleText text={LABAN_INTRO.pillarsLabel} durationMs={700} />
            </h2>
            <ul className="flex flex-wrap gap-3">
              {LABAN_INTRO.pillars.map((pillar) => (
                <li key={pillar}>
                  <span className="group flex h-[31px] items-center gap-2 rounded-full border border-line bg-white px-[14px] text-[13px] font-bold text-brand transition-[translate,border-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-brand">
                    {pillar}
                    <Image
                      src="/svg/dot.svg"
                      alt=""
                      width={6}
                      height={6}
                      className="size-1.5 shrink-0"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
