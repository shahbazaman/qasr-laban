'use client';

import { useState } from 'react';
import { ArtPlate, type PlateMood } from '@/components/ui/ArtPlate';
import { AtelierButton } from '@/components/ui/AtelierButton';

interface MoodChoice {
  id: string;
  label: string;
  mood: PlateMood;
  pairing: string;
  runnerUp: string;
  notes: string;
  sweetness: number;
  richness: number;
  crunch: number;
}

const MOODS: MoodChoice[] = [
  {
    id: 'cocoa',
    label: 'Velvet Cocoa',
    mood: 'cocoa',
    pairing: 'Fazea Chocolate Cake',
    runnerUp: 'Belgian Cocoa Shake',
    notes: 'Warm dark-chocolate pour over chilled soaked sponge, balanced with crisp biscuit crumble.',
    sweetness: 70,
    richness: 92,
    crunch: 65,
  },
  {
    id: 'mango',
    label: 'Bright & Fruity',
    mood: 'saffron',
    pairing: 'Mango Muhallabia',
    runnerUp: 'Qashtutah Mango',
    notes: 'Ripe diced mango floating over cool slow-steeped milk custard — refreshing after dinner.',
    sweetness: 62,
    richness: 60,
    crunch: 30,
  },
  {
    id: 'pistachio',
    label: 'Roasted Nutty',
    mood: 'pistachio',
    pairing: 'Pistachio Koshari',
    runnerUp: 'Creme De La Creme',
    notes: 'Toasted kunafa threads layered with aromatic pistachio butter and velvety cream.',
    sweetness: 58,
    richness: 84,
    crunch: 90,
  },
  {
    id: 'shake',
    label: 'Cold & Sippable',
    mood: 'caramel',
    pairing: 'Caramel Biscuit Shake',
    runnerUp: 'Pistachio Thick Shake',
    notes: 'Spun extra thick for easy evening walks, drive-thrus, or chilled Swiggy delivery.',
    sweetness: 74,
    richness: 78,
    crunch: 45,
  },
];

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between font-mono text-[10px] tracking-[0.14em] text-umber uppercase">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="mt-1.5 h-1 w-full bg-espresso/10">
        <div
          className="h-full bg-bronze transition-all duration-500 ease-[var(--ease-palace)]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

/**
 * ORIGINAL SECTION: Interactive Flavour & Mood Pairing Finder.
 */
export function FlavourFinder() {
  const [selectedId, setSelectedId] = useState(MOODS[0].id);
  const current = MOODS.find((m) => m.id === selectedId) ?? MOODS[0];

  return (
    <section className="border-b border-espresso/12 bg-alabaster py-20 text-espresso md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-bronze uppercase">
              Interactive Guide · First Visit
            </p>
            <h2 className="font-display-serif mt-3 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.02] font-normal">
              Find your <em className="text-bronze italic">first bowl.</em>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-umber">
            Select what you are craving tonight and we will match a signature pairing from the cold
            counter.
          </p>
        </div>

        {/* Mood tabs */}
        <div
          role="tablist"
          aria-label="Choose a dessert mood"
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {MOODS.map((m) => {
            const active = m.id === current.id;
            return (
              <button
                key={m.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(m.id)}
                className={`border px-4 py-4 text-left transition-all duration-300 ease-[var(--ease-palace)] ${
                  active
                    ? 'border-espresso bg-espresso text-[#f5f0e6]'
                    : 'border-espresso/18 bg-ivory text-espresso hover:border-bronze'
                }`}
              >
                <span
                  className={`block font-mono text-[10px] tracking-[0.16em] uppercase ${
                    active ? 'text-gold' : 'text-bronze'
                  }`}
                >
                  Mood
                </span>
                <span className="font-display-serif mt-1 block text-[22px] leading-tight">
                  {m.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Recommendation card */}
        <div className="mt-8 grid grid-cols-1 border border-espresso/14 bg-ivory lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ArtPlate
              mood={current.mood}
              variant="rect"
              indexLabel={`RECOMMENDED · ${current.label.toUpperCase()}`}
              title={current.pairing}
              className="aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[340px]"
            />
          </div>

          <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-7">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-bronze uppercase">
                Order Recommendation
              </p>
              <h3 className="font-display-serif mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-espresso">
                {current.pairing}
              </h3>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-umber">{current.notes}</p>

              <div className="mt-7 grid max-w-md grid-cols-1 gap-4 sm:grid-cols-3">
                <Meter label="Sweetness" value={current.sweetness} />
                <Meter label="Richness" value={current.richness} />
                <Meter label="Crunch" value={current.crunch} />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/12 pt-6">
              <p className="font-mono text-[11px] tracking-[0.1em] text-umber uppercase">
                Pair with: <span className="text-espresso">{current.runnerUp}</span>
              </p>
              <AtelierButton href="/products" tone="dark">
                Browse Full Menu
              </AtelierButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
