'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '@/data/faqs';
import { PillButton } from '@/components/ui/PillButton';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  const currentNum = String(openIndex + 1).padStart(2, '0');
  const totalNum = String(FAQS.length).padStart(2, '0');

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      {/* Subtle oversized outlined question mark watermark */}
      <span
        aria-hidden="true"
        className="font-display-cond pointer-events-none absolute -right-6 bottom-0 select-none leading-none text-outline-blue-thin opacity-[0.07]"
        style={{ fontSize: 'clamp(18rem, 34vw, 32rem)' }}
      >
        ?
      </span>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Header + Outlined Counter */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
                Frequently Asked Questions
              </p>
              <h2
                className="font-display-cond mt-3 leading-[1.03] text-brand"
                style={{ fontSize: 'clamp(2.3rem, 4vw, 3.5rem)' }}
              >
                Have Questions?
                <br />
                We&apos;ve Got Answers.
              </h2>

              <div className="mt-8 flex items-baseline gap-2" aria-live="polite">
                <span
                  className="font-display-cond text-outline-blue leading-none tabular-nums"
                  style={{ fontSize: 'clamp(4rem, 7vw, 6.25rem)' }}
                >
                  {currentNum}
                </span>
                <span className="font-display-cond text-3xl text-brand/45 tabular-nums md:text-4xl">
                  / {totalNum}
                </span>
              </div>

              <div className="mt-8">
                <PillButton href="/contact" variant="blue">
                  Still curious? Talk to us
                </PillButton>
              </div>
            </div>
          </div>

          {/* Right Exclusive Accordion Stack */}
          <div className="space-y-3.5 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-btn`;

              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-[26px] border transition-colors duration-300 ${
                    isOpen
                      ? 'on-blue border-brand bg-brand text-white shadow-[0_18px_42px_rgba(1,93,230,0.2)]'
                      : 'border-brand/25 bg-white text-brand hover:border-brand/60'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? idx : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7 md:py-6"
                  >
                    <span className="flex items-center gap-4">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-bold tabular-nums ${
                          isOpen
                            ? 'border-white bg-white text-brand'
                            : 'border-brand/35 text-brand'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className="font-semibold tracking-[-0.02em]"
                        style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.25rem)' }}
                      >
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                        isOpen ? 'border-white/40 text-white' : 'border-brand/25 text-brand'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-6 pl-[4.5rem] text-[15px] leading-relaxed text-white/95 md:px-7 md:pb-7 md:pl-[5.25rem] md:text-[16px]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
