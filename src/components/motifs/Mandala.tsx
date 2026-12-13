import type { CSSProperties } from 'react';

interface MandalaProps {
  variant?: 'procedural' | 'artwork';
  className?: string;
  strokeColor?: string;
  opacity?: number;
  style?: CSSProperties;
  decorative?: boolean;
  priority?: boolean;
}

const RINGS = [90, 150, 230, 310, 390, 470];
const PETAL_LAYERS: Array<[number, number, number]> = [
  [12, 150, 34],
  [16, 230, 42],
  [20, 310, 46],
  [24, 390, 50],
];

export function Mandala({
  variant = 'procedural',
  className = '',
  strokeColor = '#8F1514',
  opacity = 0.85,
  style,
  decorative = true,
  priority = false,
}: MandalaProps) {
  const basePath = import.meta.env.BASE_URL || '/';

  if (variant === 'artwork') {
    const priorityAttr = priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {};
    return (
      <picture className={className} style={{ opacity, ...style }} aria-hidden={decorative}>
        <source
          srcSet={`${basePath}assets/intro/tex-sm.avif 720w, ${basePath}assets/intro/tex.avif 1920w`}
          sizes="100vw"
          type="image/avif"
        />
        <source
          srcSet={`${basePath}assets/intro/tex-sm.webp 720w, ${basePath}assets/intro/tex.webp 1920w`}
          sizes="100vw"
          type="image/webp"
        />
        <img
          src={`${basePath}assets/intro/tex-sm.webp`}
          alt={decorative ? '' : 'ENYUGMA screen-printed mandala background'}
          className="h-full w-full object-cover select-none pointer-events-none"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...priorityAttr}
        />
      </picture>
    );
  }

  return (
    <svg
      viewBox="-500 -500 1000 1000"
      className={className}
      style={{ opacity, ...style }}
      aria-hidden={decorative}
      role={decorative ? undefined : 'img'}
    >
      <g fill="none" stroke={strokeColor} strokeWidth={2.2} vectorEffect="non-scaling-stroke">
        {RINGS.map((r) => (
          <circle key={r} cx={0} cy={0} r={r} />
        ))}
        {PETAL_LAYERS.map(([count, r, w], layerIdx) =>
          Array.from({ length: count }, (_, i) => {
            const angle = (i * 360) / count;
            const d = `M0,${-r} C${w},${-r - w * 0.9} ${w * 0.5},${-r - w * 1.7} 0,${-r - w * 2.1} C${-w * 0.5},${-r - w * 1.7} ${-w},${-r - w * 0.9} 0,${-r}`;
            return <path key={`${layerIdx}-${i}`} d={d} transform={`rotate(${angle})`} />;
          }),
        )}
      </g>
    </svg>
  );
}
