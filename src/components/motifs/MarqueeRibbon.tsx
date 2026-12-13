interface MarqueeItem {
  en: string;
  hi: string;
}

interface MarqueeRibbonProps {
  items: readonly MarqueeItem[];
  className?: string;
}

export function MarqueeRibbon({ items, className = '' }: MarqueeRibbonProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={`marquee-wrapper w-full overflow-hidden border-y-[3px] border-charcoal bg-mustard text-charcoal py-3 select-none ${className}`}
      aria-label="Featured ENYUGMA events marquee"
    >
      <div className="animate-marquee items-center gap-8">
        {doubled.map((item, idx) => (
          <span
            key={`${item.en}-${idx}`}
            className="inline-flex items-center gap-4 whitespace-nowrap font-display text-lg sm:text-xl tracking-wider uppercase"
          >
            <span>{item.en}</span>
            <span className="text-crimson font-hindi text-base sm:text-lg" lang="hi">
              {item.hi}
            </span>
            <span className="inline-block h-2.5 w-2.5 rotate-45 bg-crimson border border-charcoal" />
          </span>
        ))}
      </div>
    </div>
  );
}
