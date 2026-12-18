export function SocialIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: 'instagram' | 'facebook' | 'whatsapp';
  className?: string;
}) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v5h4v-5h3l1-4h-4V9c0-.6.4-1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.3 1.3-4.1A8 8 0 1 1 20 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 8.9c.3-.3.7-.3 1 0l.8.9c.3.3.3.7 0 1l-.4.4c.4.8 1.2 1.6 2 2l.4-.4c.3-.3.7-.3 1 0l.9.8c.3.3.3.7 0 1-.5.5-1.4.8-2.3.5-1.8-.6-3.7-2.5-4.3-4.3-.3-.9 0-1.8.5-2.3l.4.4Z"
        fill="currentColor"
      />
    </svg>
  );
}
