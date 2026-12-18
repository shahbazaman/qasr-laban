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
          background: '#015de6',
          borderRadius: 120,
          color: '#ffffff',
          fontSize: 240,
          fontWeight: 900,
          fontFamily: 'sans-serif',
        }}
      >
        LH
      </div>
    ),
    { ...size }
  );
}
