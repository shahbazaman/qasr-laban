'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
          backgroundColor: '#015de6',
          color: '#ffffff',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>Temporary Error</h1>
          <p style={{ opacity: 0.9, marginBottom: '1.5rem' }}>
            Something unexpected happened at the application root.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              border: 'none',
              borderRadius: '9999px',
              background: '#ffffff',
              color: '#015de6',
              padding: '0.75rem 1.75rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
