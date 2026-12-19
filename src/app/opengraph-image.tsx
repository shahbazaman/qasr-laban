import { ImageResponse } from 'next/og';
import { SITE } from '@/data/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${SITE.name} — Creamy Laban Desserts & Thick Shakes`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#015de6',
          padding: '72px',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 6, opacity: 0.85 }}>
          {SITE.name.toUpperCase()}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 0.95 }}>
            INDIA&apos;S FAVOURITE LABAN
          </div>
          <div style={{ fontSize: 30, opacity: 0.9, maxWidth: 820 }}>
            Egyptian-inspired creamy milk puddings &amp; viral treats across 30+ outlets in Kerala &amp; Tamil Nadu.
          </div>
        </div>
        <div style={{ fontSize: 20, opacity: 0.72 }}>Design-Study Clone · Next.js &amp; Vercel</div>
      </div>
    ),
    { ...size }
  );
}
