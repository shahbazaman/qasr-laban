import { ImageResponse } from 'next/og';
import { SITE } from '@/data/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${SITE.name} — Egyptian-Inspired Dessert Lounges in Kerala & Tamil Nadu`;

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
          backgroundColor: '#0f1412',
          padding: '72px',
          color: '#f5f0e6',
          border: '2px solid rgba(223, 177, 91, 0.35)',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: 6,
            color: '#dfb15b',
            fontFamily: 'sans-serif',
          }}
        >
          <span>QASR LABAN</span>
          <span>KONDOTTY · KERALA &amp; TN</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 86, lineHeight: 0.98, fontStyle: 'italic' }}>
            Chilled milk, layered
          </div>
          <div style={{ fontSize: 86, lineHeight: 0.98 }}>like Cairo at midnight.</div>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              color: '#b8b0a2',
              maxWidth: 820,
              fontFamily: 'sans-serif',
              marginTop: 8,
            }}
          >
            30+ dessert lounges · Dine-in, takeaway, Swiggy &amp; Zomato · {SITE.phoneDisplay}
          </div>
        </div>
        <div style={{ width: '100%', height: 2, backgroundColor: 'rgba(223, 177, 91, 0.45)' }} />
      </div>
    ),
    { ...size }
  );
}
