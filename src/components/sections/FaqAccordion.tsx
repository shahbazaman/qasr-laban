'use client';

import { useState } from 'react';
import { FAQS } from '@/data/faqs';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { ScrambleText } from '@/components/motion/ScrambleText';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative isolate overflow-hidden bg-paper py-16 md:py-24">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-4%] -z-10 font-display text-[clamp(18rem,40vw,36rem)] leading-none font-black text-outline select-none [--stroke:rgba(1,93,230,0.1)]"
      >
        ?
      </p>

      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 md:px-10 lg:grid-cols-[1fr_620px] lg:gap-12 lg:px-[44px]">
        {/* Sticky Left Column + Sliding Outlined Counter */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-display text-[16px] font-bold tracking-[0.08em] text-brand uppercase sm:text-[18px] lg:text-[20px]">
            <ScrambleText text="Frequently Asked Questions" durationMs={860} />
          </p>

          <SplitHeading
            as="h2"
            lines={[
              ['HAVE', 'QUESTIONS?'],
              ["WE'VE", 'GOT', 'ANSWERS.'],
            ]}
            srOnlyText="HAVE QUESTIONS? WE'VE GOT ANSWERS."
            className="mt-[22px] font-display text-[clamp(2.5rem,4.6875vw,3.75rem)] leading-[1.05] font-black text-brand uppercase"
          />

          <div className="mt-8 hidden items-end gap-4 lg:flex" aria-live="polite">
            <span className="h-[1.3em] overflow-hidden font-display text-[8.5rem] font-black tabular-nums">
              <span
                className="block transition-transform duration-700 ease-[var(--ease-out-expo)]"
                style={{ transform: `translateY(-${openIndex * 1.3}em)` }}
              >
                {FAQS.map((item) => (
                  <span
                    key={item.id}
                    className="grid h-[1.3em] place-items-center leading-[0.8] text-outline [--stroke:var(--color-brand)]"
                  >
                    {item.number}
                  </span>
                ))}
              </span>
            </span>
            <span className="pb-2 font-display text-[14px] font-bold tracking-[0.14em] text-muted uppercase">
              / 0{FAQS.length}
            </span>
          </div>

          <div className="mt-8">
            <PillButton href="/contact" variant="blue">
              Still curious? Talk to us
            </PillButton>
          </div>
        </div>

        {/* Right Smooth Grid-Row Accordion List with Staggered Word Reveal */}
        <ul className="flex flex-col gap-3 [perspective:1200px]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-btn`;
            const words = item.answer.split(' ');

            return (
              <li
                key={item.id}
                className={`group rounded-[26px] border transition-[background-color,border-color,translate] duration-500 ease-[var(--ease-out-expo)] ${
                  isOpen
                    ? 'on-blue border-brand bg-brand text-white'
                    : 'border-line-soft bg-white text-brand hover:-translate-y-1 hover:border-brand/30'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(idx)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left text-[clamp(1.05rem,1.6vw,1.25rem)] font-semibold tracking-[-0.02em] md:px-7 md:py-6"
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full font-display text-[15px] font-black transition-colors duration-300 ${
                        isOpen
                          ? 'bg-sun text-ink'
                          : 'bg-white text-brand ring-1 ring-brand group-hover:bg-brand group-hover:text-white'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="flex-1">{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-[rotate,background-color] duration-500 ease-[var(--ease-out-expo)] ${
                        isOpen ? 'rotate-180 bg-white/15' : 'bg-white ring-1 ring-brand'
                      }`}
                    >
                      <span
                        className={`absolute h-[2px] w-3.5 rounded-full ${
                          isOpen ? 'bg-white' : 'bg-ink'
                        }`}
                      />
                      <span
                        className={`absolute h-[2px] w-3.5 rounded-full transition-[rotate] duration-500 ease-[var(--ease-out-expo)] ${
                          isOpen ? 'rotate-0 bg-white' : 'rotate-90 bg-ink'
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,visibility] duration-500 ease-[var(--ease-out-expo)] ${
                    isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 pl-[4.75rem] text-[15px] leading-[1.65] text-white/92 md:px-7 md:pb-7 md:pl-[5.25rem]">
                      {words.map((word, wIdx) => (
                        <span
                          key={wIdx}
                          className={`mr-[0.28em] inline-block transition-[opacity,translate] duration-500 ease-[var(--ease-out-expo)] ${
                            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                          }`}
                          style={{ transitionDelay: isOpen ? `${Math.min(wIdx * 12, 260)}ms` : '0ms' }}
                        >
                          {word}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
