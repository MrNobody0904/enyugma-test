interface RangoliCornerProps {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
  accent?: string;
  className?: string;
}

const ROTATION_BY_POS = {
  'top-left': '0deg',
  'top-right': '90deg',
  'bottom-right': '180deg',
  'bottom-left': '270deg',
};

export function RangoliCorner({
  position = 'top-left',
  color = '#8F1514',
  accent = '#F5CB20',
  className = '',
}: RangoliCornerProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`h-10 w-10 pointer-events-none select-none ${className}`}
      style={{ transform: `rotate(${ROTATION_BY_POS[position]})` }}
      aria-hidden="true"
    >
      <path d="M4,4 L54,4 L4,54 Z" fill="none" stroke={color} strokeWidth="2.5" />
      <path d="M4,26 C18,26 26,18 26,4" fill="none" stroke={color} strokeWidth="2.5" />
      <path d="M4,42 C24,42 42,24 42,4" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="14" cy="14" r="4" fill={accent} stroke={color} strokeWidth="2" />
      <circle cx="32" cy="11" r="2.5" fill={color} />
      <circle cx="11" cy="32" r="2.5" fill={color} />
    </svg>
  );
}
