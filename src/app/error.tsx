'use client';

import { AtelierButton } from '@/components/ui/AtelierButton';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[72vh] flex-col items-center justify-center bg-obsidian px-5 py-24 text-center text-[#f5f0e6]">
      <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">Unexpected Error</p>
      <h1 className="font-display-serif mt-4 text-4xl text-[#f5f0e6] md:text-6xl">
        Something went sideways.
      </h1>
      <p className="mt-3 max-w-md text-[15px] text-linen">
        Please try reloading this page or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <AtelierButton onClick={reset} tone="gold">
          Try Again
        </AtelierButton>
        <AtelierButton href="/" tone="ghost-dark">
          Back Home
        </AtelierButton>
      </div>
    </section>
  );
}
