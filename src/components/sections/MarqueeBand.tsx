import { StarburstIcon } from '@/components/ui/StarburstIcon';

const ITEMS = ['LABAN', 'DAILY', 'LABAN', 'DAILY', 'LABAN', 'DAILY', 'LABAN', 'DAILY'];

export function MarqueeBand() {
  return (
    <section
      aria-hidden="true"
      className="marquee-wrap overflow-hidden bg-white py-12 select-none md:py-16"
    >
      {/* Row 1: Solid royal blue */}
      <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap md:gap-12">
        {[...ITEMS, ...ITEMS].map((word, i) => (
          <div key={`solid-${i}`} className="flex items-center gap-8 md:gap-12">
            <span
              className="font-display-cond leading-none text-brand"
              style={{ fontSize: 'clamp(4rem, 9.5vw, 8.25rem)' }}
            >
              {word}
            </span>
            <StarburstIcon size={40} className="shrink-0 text-brand md:h-12 md:w-12" />
          </div>
        ))}
      </div>

      {/* Row 2: Outlined royal blue stroke */}
      <div className="mt-3 flex w-max animate-marquee-right items-center gap-8 whitespace-nowrap md:mt-5 md:gap-12">
        {[...ITEMS, ...ITEMS].map((word, i) => (
          <div key={`outline-${i}`} className="flex items-center gap-8 md:gap-12">
            <span
              className="font-display-cond text-outline-blue leading-none"
              style={{ fontSize: 'clamp(4rem, 9.5vw, 8.25rem)' }}
            >
              {word}
            </span>
            <StarburstIcon size={40} className="shrink-0 text-brand/60 md:h-12 md:w-12" />
          </div>
        ))}
      </div>
    </section>
  );
}
