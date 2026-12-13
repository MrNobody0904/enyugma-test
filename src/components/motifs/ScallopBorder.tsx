interface ScallopBorderProps {
  className?: string;
  fill?: string;
  stroke?: string;
  dotColor?: string;
  flip?: boolean;
}

export function ScallopBorder({
  className = '',
  fill = '#F5CB20',
  stroke = '#25211F',
  dotColor = '#D92F24',
  flip = false,
}: ScallopBorderProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none ${className}`}
      style={flip ? { transform: 'scaleY(-1)' } : undefined}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="block h-5 w-full">
        <defs>
          <pattern id="scallop-unit" width="48" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M0,0 L48,0 L48,10 A24,18 0 0,1 0,10 Z"
              fill={fill}
              stroke={stroke}
              strokeWidth="2.5"
            />
            <circle cx="24" cy="11" r="3.5" fill={dotColor} stroke={stroke} strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="1200" height="28" fill="url(#scallop-unit)" />
      </svg>
    </div>
  );
}
