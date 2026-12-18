import Image from 'next/image';

const WORDS = ['Fresh', 'Layered', 'Laban', 'Daily', 'Fresh', 'Layered', 'Laban', 'Daily'];

export function MarqueeBand() {
  return (
    <section
      aria-hidden="true"
      className="marquee-wrap overflow-hidden bg-paper py-10 font-display text-[clamp(4.5rem,13vw,12rem)] leading-[0.95] font-black uppercase select-none md:py-16"
    >
      {/* Row 1: Solid royal blue */}
      <div className="flex w-max animate-marquee-left gap-[0.35em] text-brand">
        {[...WORDS, ...WORDS].map((word, i) => (
          <span key={`solid-${i}`} className="flex items-center gap-[0.35em]">
            {word}
            <Image
              src="/svg/marquee-star.svg"
              alt=""
              width={100}
              height={100}
              className="inline-block size-[0.7em] shrink-0"
            />
          </span>
        ))}
      </div>

      {/* Row 2: Outlined royal blue stroke */}
      <div className="flex w-max animate-marquee-right gap-[0.35em] text-outline [--stroke:var(--color-brand)]">
        {[...WORDS, ...WORDS].map((word, i) => (
          <span key={`outline-${i}`} className="flex items-center gap-[0.35em]">
            {word}
            <Image
              src="/svg/marquee-star.svg"
              alt=""
              width={100}
              height={100}
              className="inline-block size-[0.7em] shrink-0"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
