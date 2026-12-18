export function StarburstIcon({
  size = 24,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 1L20.8 11.4L29.5 5.1L24.5 14.3L35 14.2L26.2 19.6L34.2 26.8L23.5 24.4L25.6 35L18 27.1L10.4 35L12.5 24.4L1.8 26.8L9.8 19.6L1 14.2L11.5 14.3L6.5 5.1L15.2 11.4L18 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StarburstArrow({
  variant = 'onBlue',
  size = 28,
}: {
  variant?: 'onBlue' | 'onWhite' | 'outline';
  size?: number;
}) {
  const starColor =
    variant === 'onBlue' ? 'text-white' : variant === 'onWhite' ? 'text-brand' : 'text-brand';
  const arrowColor = variant === 'onBlue' ? 'text-brand' : 'text-white';

  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <StarburstIcon
        size={size}
        className={`transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-90 ${starColor}`}
      />
      <svg
        width={Math.round(size * 0.44)}
        height={Math.round(size * 0.44)}
        viewBox="0 0 16 16"
        fill="none"
        className={`pointer-events-none absolute transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-[1px] group-hover:-translate-y-[1px] ${arrowColor}`}
      >
        <path
          d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
