import { useEffect, useRef, useState } from 'react';
import { ABOUT_COPY, RETRO_SIGNAGE } from '../../content/site';
import { prefersReducedMotion } from '../../lib/motion';
import { JaaliDivider } from '../motifs/JaaliDivider';
import { Paisley } from '../motifs/Paisley';
import { RangoliCorner } from '../motifs/RangoliCorner';
import { HindiPosterWatermark, StampFrame } from '../motifs/RetroBgLayers';
import { SectionHeading } from '../ui/SectionHeading';

function StatSeal({
  label,
  value,
  suffix = '',
  displayOverride,
  note,
}: {
  label: string;
  value: number;
  suffix?: string;
  displayOverride?: string;
  note: string;
}) {
  const [count, setCount] = useState(prefersReducedMotion() ? value : 0);
  const sealRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (displayOverride || prefersReducedMotion()) {
      setCount(value);
      return;
    }

    const node = sealRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setCount(value);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const start = performance.now();
          const duration = 700;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [value, displayOverride]);

  return (
    <div
      ref={sealRef}
      className="poster-card bg-cream text-charcoal p-5 flex flex-col items-center justify-center text-center relative"
    >
      {/* Seal inner double border */}
      <div className="pointer-events-none absolute inset-2 border-2 border-dashed border-crimson/70" />
      <span className="relative z-10 inline-block bg-crimson px-2 py-0.5 text-[10px] font-bold tracking-[0.18em] text-cream uppercase">
        {note}
      </span>
      <p className="relative z-10 mt-3 font-display text-4xl sm:text-5xl text-crimson leading-none">
        {displayOverride ?? `${count.toLocaleString('en-IN')}${suffix}`}
      </p>
      <p className="relative z-10 mt-2 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-charcoal">
        {label}
      </p>
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-reveal="section"
      className="paper-surface relative border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <HindiPosterWatermark text={RETRO_SIGNAGE.aboutWatermarkHi} tone="on-cream" className="bottom-12" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          id="about-heading"
          eyebrow={ABOUT_COPY.eyebrow}
          title={ABOUT_COPY.title}
          subtitleHi={ABOUT_COPY.subtitleHi}
          tone="on-cream"
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Printed manifesto placard inside perforated StampFrame */}
          <StampFrame className="lg:col-span-7">
            <div className="relative p-6 sm:p-8 double-frame">
              <RangoliCorner position="top-left" className="absolute top-2 left-2" />
              <RangoliCorner position="top-right" className="absolute top-2 right-2" />

              <p className="font-sans text-lg sm:text-xl leading-relaxed font-semibold text-charcoal pt-4">
                {ABOUT_COPY.manifesto}
              </p>

              <div className="mt-6 border-t-2 border-dashed border-charcoal pt-5 flex items-start gap-4">
                <Paisley className="h-12 w-12 shrink-0" />
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-crimson">
                    {ABOUT_COPY.etymologyLabel}
                  </p>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-charcoal">
                    {ABOUT_COPY.etymologyText}
                  </p>
                </div>
              </div>
            </div>
          </StampFrame>

          {/* 4 Stat Seals */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {ABOUT_COPY.stats.map((stat) => (
              <StatSeal
                key={stat.label}
                label={stat.label}
                value={stat.value}
                suffix={'suffix' in stat ? stat.suffix : ''}
                displayOverride={'displayOverride' in stat ? stat.displayOverride : undefined}
                note={stat.note}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-12">
        <JaaliDivider />
      </div>
    </section>
  );
}
