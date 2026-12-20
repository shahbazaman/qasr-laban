'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { ArtPlate, type PlateMood } from '@/components/ui/ArtPlate';

interface SignatureItem {
  id: string;
  index: string;
  name: string;
  category: 'Milk Puddings' | 'Cakes' | 'Thick Shakes';
  note: string;
  mood: PlateMood;
}

const SIGNATURES: SignatureItem[] = [
  {
    id: 'mango-muhallabia',
    index: '01',
    name: 'Mango Muhallabia',
    category: 'Milk Puddings',
    note: 'Chilled milk custard crowned with glossy ripe mango cubes.',
    mood: 'saffron',
  },
  {
    id: 'fazea-chocolate',
    index: '02',
    name: 'Fazea Chocolate Cake',
    category: 'Cakes',
    note: 'Milk-soaked cocoa sponge under a warm ganache pour.',
    mood: 'cocoa',
  },
  {
    id: 'layalee-velvet',
    index: '03',
    name: 'Layalee Velvet',
    category: 'Cakes',
    note: 'Whipped mascarpone cloud finished with crimson velvet crumb.',
    mood: 'velvet',
  },
  {
    id: 'pistachio-koshari',
    index: '04',
    name: 'Pistachio Koshari',
    category: 'Milk Puddings',
    note: 'Crisp kunafa threads, roasted pistachio butter, and cream.',
    mood: 'pistachio',
  },
  {
    id: 'caramel-shake',
    index: '05',
    name: 'Caramel Biscuit Shake',
    category: 'Thick Shakes',
    note: 'Cold-spun malted caramel milk topped with spiced biscuit.',
    mood: 'caramel',
  },
  {
    id: 'creme-de-la-creme',
    index: '06',
    name: 'Creme De La Creme',
    category: 'Milk Puddings',
    note: 'Silky pistachio cream layered with macerated strawberries.',
    mood: 'pistachio',
  },
  {
    id: 'belgian-cocoa-shake',
    index: '07',
    name: 'Belgian Cocoa Shake',
    category: 'Thick Shakes',
    note: 'Dense dark cocoa folded into slow-chilled sweet milk.',
    mood: 'cocoa',
  },
  {
    id: 'saffron-cup',
    index: '08',
    name: 'Golden Saffron Cup',
    category: 'Milk Puddings',
    note: 'Aromatic saffron threads steeped overnight into velvety laban.',
    mood: 'saffron',
  },
];

const CATEGORIES = ['All', 'Milk Puddings', 'Cakes', 'Thick Shakes'] as const;

/**
 * Horizontal snap-scroll Signature Atelier Rail with category filters and progress track.
 */
export function SignatureRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeIdx, setActiveIdx] = useState(0);

  const visible =
    filter === 'All' ? SIGNATURES : SIGNATURES.filter((item) => item.category === filter);

  const scrollByCard = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = railRef.current;
    if (!el || visible.length <= 1) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = el.scrollLeft / maxScroll;
    setActiveIdx(Math.round(ratio * (visible.length - 1)));
  };

  const pct = visible.length > 1 ? ((activeIdx + 1) / visible.length) * 100 : 100;

  return (
    <section id="signatures" className="bg-obsidian py-20 text-[#f5f0e6] md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#f5f0e6]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
              Chapter II · Signature Table
            </p>
            <h2 className="font-display-serif mt-3 text-[clamp(2.5rem,5vw,4.3rem)] leading-[0.98] font-normal">
              From the <em className="text-gold italic">cold counter.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div role="tablist" aria-label="Filter signature desserts" className="flex flex-wrap gap-5">
              {CATEGORIES.map((cat) => {
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => {
                      setFilter(cat);
                      setActiveIdx(0);
                      railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                    }}
                    className={`border-b pb-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                      selected
                        ? 'border-gold text-gold'
                        : 'border-transparent text-linen hover:text-[#f5f0e6]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll left"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#f5f0e6]/25 text-[#f5f0e6] transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll right"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#f5f0e6]/25 text-[#f5f0e6] transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Snap Horizontal Rail */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {visible.map((item) => (
            <Link
              key={item.id}
              href="/products"
              className="group flex w-[280px] shrink-0 snap-start flex-col border border-[#f5f0e6]/12 bg-obsidian-soft p-4 transition-all duration-500 ease-[var(--ease-palace)] hover:border-gold/55 sm:w-[320px]"
            >
              <ArtPlate
                mood={item.mood}
                variant="rect"
                indexLabel={`NO. ${item.index}`}
                className="aspect-[4/5] w-full transition-transform duration-700 ease-[var(--ease-palace)] group-hover:scale-[1.015]"
              />
              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                    {item.category}
                  </p>
                  <h3 className="font-display-serif mt-1 text-[26px] leading-tight text-[#f5f0e6] transition-colors group-hover:text-gold">
                    {item.name}
                  </h3>
                </div>
                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-linen transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2.5 text-[13px] leading-relaxed text-linen">{item.note}</p>
            </Link>
          ))}
        </div>

        {/* Progress bar + Full Menu link */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.16em] text-gold tabular-nums">
              {String(Math.min(activeIdx + 1, visible.length)).padStart(2, '0')} /{' '}
              {String(visible.length).padStart(2, '0')}
            </span>
            <div className="h-px w-40 bg-[#f5f0e6]/16 sm:w-56">
              <div
                className="h-full bg-gold transition-all duration-300 ease-[var(--ease-palace)]"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <Link
            href="/products"
            className="link-underline font-mono text-[11px] tracking-[0.16em] text-[#f5f0e6] uppercase hover:text-gold"
          >
            View all 26 menu creations
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
