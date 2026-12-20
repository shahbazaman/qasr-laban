'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '@/data/faqs';

/** Single-column architectural hairline ledger FAQ accordion on Obsidian dark. */
export function LedgerFaq() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="faqs" className="border-t border-[#f5f0e6]/12 bg-obsidian py-20 text-[#f5f0e6] md:py-28">
      <div className="mx-auto max-w-[1040px] px-5 md:px-10">
        <div className="text-center">
          <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
            Questions &amp; Details
          </p>
          <h2 className="font-display-serif mt-3 text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.02] font-normal">
            Frequently <em className="text-gold italic">asked.</em>
          </h2>
        </div>

        <ul className="mt-14 divide-y divide-[#f5f0e6]/14 border-y border-[#f5f0e6]/14">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <li key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-gold"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-gold">
                      {faq.number}
                    </span>
                    <span className="font-display-serif text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug text-[#f5f0e6]">
                      {faq.question}
                    </span>
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ease-[var(--ease-palace)] ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-palace)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pl-11 text-[15px] leading-[1.75] text-linen max-w-3xl">
                      {faq.answer}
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
