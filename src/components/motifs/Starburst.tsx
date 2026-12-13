interface StarburstProps {
  className?: string;
  fill?: string;
  tickColor?: string;
  showTicks?: boolean;
}

// Exact geometry matching reference ENYUGMA___Opening_Sequence.html burst (28 pts + 48 ticks)
const BURST_POINTS = Array.from({ length: 56 }, (_, i) => {
  const r = i % 2 ? 250 : i % 4 === 0 ? 470 : 400;
  const angle = (i * Math.PI) / 28;
  return `${(Math.cos(angle) * r).toFixed(1)},${(Math.sin(angle) * r).toFixed(1)}`;
}).join(' ');

const TICKS = Array.from({ length: 48 }, (_, i) => {
  const angle = (i * Math.PI) / 24;
  const r1 = i % 2 ? 420 : 455;
  const r2 = r1 + (i % 2 ? 26 : 44);
  return {
    x1: Math.cos(angle) * r1,
    y1: Math.sin(angle) * r1,
    x2: Math.cos(angle) * r2,
    y2: Math.sin(angle) * r2,
  };
});

export function Starburst({
  className = 'h-32 w-32',
  fill = '#F5CB20',
  tickColor = '#F1DFC0',
  showTicks = true,
}: StarburstProps) {
  return (
    <svg viewBox="-500 -500 1000 1000" className={className} aria-hidden="true">
      <polygon points={BURST_POINTS} fill={fill} />
      {showTicks && (
        <g stroke={tickColor} strokeWidth={3}>
          {TICKS.map((t, idx) => (
            <line key={idx} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
          ))}
        </g>
      )}
    </svg>
  );
}
