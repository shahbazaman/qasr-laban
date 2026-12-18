'use client';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export function AnalyticsGate() {
  if (process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS !== 'true') return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
