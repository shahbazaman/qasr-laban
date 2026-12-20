'use client';

import { useEffect } from 'react';
import { PillButton } from '@/components/ui/PillButton';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Route error boundary:', error);
  }, [error]);

  return (
    <section className="flex min-h-[72vh] flex-col items-center justify-center bg-white px-5 pt-32 pb-20 text-center md:px-10">
      <p className="text-xs font-bold tracking-[0.16em] text-danger uppercase">
        Something went wrong
      </p>
      <h1 className="font-display-cond mt-3 text-5xl text-brand md:text-6xl">
        Unexpected Hiccup
      </h1>
      <p className="mt-4 max-w-md text-[16px] text-brand/85">
        We hit a snag loading this page. Try refreshing the view or return home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <PillButton onClick={reset} variant="blue">
          Try Again
        </PillButton>
        <PillButton href="/" variant="outline">
          Go Home
        </PillButton>
      </div>
    </section>
  );
}
