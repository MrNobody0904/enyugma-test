import { Mandala } from '../motifs/Mandala';
import { RangoliCorner } from '../motifs/RangoliCorner';

interface DuotonePlaceholderProps {
  label: string;
  spec: string;
  aspectClass?: string;
  variant?: 'red-cream' | 'crimson-mustard' | 'charcoal-cream';
  className?: string;
}

/* TODO: Replace DuotonePlaceholder blocks with optimized local WebP/AVIF photography wrapped in .duotone-frame */
export function DuotonePlaceholder({
  label,
  spec,
  aspectClass = 'aspect-[16/10]',
  variant = 'red-cream',
  className = '',
}: DuotonePlaceholderProps) {
  const bg =
    variant === 'crimson-mustard'
      ? 'bg-crimson text-mustard'
      : variant === 'charcoal-cream'
        ? 'bg-charcoal text-cream'
        : 'bg-red text-cream';

  const stroke =
    variant === 'crimson-mustard' || variant === 'charcoal-cream' ? '#F5CB20' : '#8F1514';

  return (
    <div
      className={`duotone-frame relative border-[3px] border-charcoal flex flex-col items-center justify-center p-4 text-center ${aspectClass} ${bg} ${className}`}
      role="img"
      aria-label={`${label} — ${spec}`}
    >
      <div className="absolute inset-0 halftone-dots-light opacity-75 pointer-events-none" />
      <Mandala
        variant="procedural"
        strokeColor={stroke}
        opacity={0.48}
        className="absolute h-[130%] w-[130%] pointer-events-none"
      />
      <RangoliCorner position="top-left" color="#25211F" className="absolute top-1 left-1 opacity-70" />
      <RangoliCorner position="bottom-right" color="#25211F" className="absolute bottom-1 right-1 opacity-70" />
      <div className="relative z-10 border-2 border-charcoal bg-cream/95 text-charcoal px-3 py-2 shadow-[3px_3px_0_var(--charcoal)] max-w-[90%]">
        <p className="font-display text-sm sm:text-base tracking-wider uppercase">{label}</p>
        <p className="mt-0.5 text-[11px] font-bold tracking-widest uppercase text-crimson">
          PLACEHOLDER · {spec}
        </p>
      </div>
    </div>
  );
}
