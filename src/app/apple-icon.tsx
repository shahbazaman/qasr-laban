import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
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
          border: '6px solid #dfb15b',
          fontSize: 82,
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
