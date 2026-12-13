interface JaaliDividerProps {
  className?: string;
  color?: string;
  accentColor?: string;
}

export function JaaliDivider({
  className = '',
  color = '#25211F',
  accentColor = '#F5CB20',
}: JaaliDividerProps) {
  return (
    <div className={`w-full overflow-hidden py-2 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 36"
        preserveAspectRatio="none"
        className="h-7 w-full block"
      >
        <defs>
          <pattern id="jaali-cell" width="40" height="36" patternUnits="userSpaceOnUse">
            <rect width="40" height="36" fill="none" />
            <path
              d="M0,18 L20,2 L40,18 L20,34 Z"
              fill="none"
              stroke={color}
              strokeWidth="2.5"
            />
            <path
              d="M10,18 L20,10 L30,18 L20,26 Z"
              fill={accentColor}
              stroke={color}
              strokeWidth="1.5"
            />
            <circle cx="0" cy="18" r="2.5" fill={color} />
            <circle cx="40" cy="18" r="2.5" fill={color} />
          </pattern>
        </defs>
        <line x1="0" y1="2" x2="1200" y2="2" stroke={color} strokeWidth="3" />
        <rect x="0" y="0" width="1200" height="36" fill="url(#jaali-cell)" />
        <line x1="0" y1="34" x2="1200" y2="34" stroke={color} strokeWidth="3" />
      </svg>
    </div>
  );
}
