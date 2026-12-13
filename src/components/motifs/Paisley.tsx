interface PaisleyProps {
  className?: string;
  fill?: string;
  stroke?: string;
  flip?: boolean;
}

export function Paisley({
  className = 'h-10 w-10',
  fill = '#F5CB20',
  stroke = '#25211F',
  flip = false,
}: PaisleyProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <path
        d="M34,8 C48,8 54,20 50,34 C46,48 32,56 20,52 C10,48 10,34 18,28 C25,23 34,26 32,34 C30,39 24,38 24,34"
        fill={fill}
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="38" cy="22" r="3" fill={stroke} />
      <circle cx="28" cy="44" r="2.5" fill={stroke} />
    </svg>
  );
}
