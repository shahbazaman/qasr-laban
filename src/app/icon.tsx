import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0f1412',
          color: '#dfb15b',
          border: '18px solid #dfb15b',
          fontSize: 220,
          fontWeight: 600,
          fontFamily: 'Georgia, serif',
        }}
      >
        Q
      </div>
    ),
    { ...size }
  );
}
