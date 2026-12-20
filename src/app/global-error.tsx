'use client';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#0f1412', color: '#f5f0e6', fontFamily: 'Georgia, serif' }}>
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <p style={{ color: '#dfb15b', letterSpacing: '0.2em', fontSize: '12px', textTransform: 'uppercase' }}>
            Qasr Laban Atelier
          </p>
          <h1 style={{ fontSize: '42px', marginTop: '12px', fontWeight: 400 }}>
            Something interrupted this page.
          </h1>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: '24px',
              background: '#dfb15b',
              color: '#0f1412',
              border: 'none',
              padding: '12px 24px',
              cursor: 'pointer',
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            Reload Page
          </button>
        </main>
      </body>
    </html>
  );
}
