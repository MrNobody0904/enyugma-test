import { Link } from 'react-router-dom';
import { Calendar, Mic2 } from 'lucide-react';
import { PRO_SHOWS } from '../../content/proshows';
import { RETRO_SIGNAGE, SECTION_TITLES } from '../../content/site';
import {
  HindiPosterWatermark,
  SunburstRaysBg,
  TransistorDialMotif,
} from '../motifs/RetroBgLayers';
import { Starburst } from '../motifs/Starburst';
import { DuotonePlaceholder } from '../ui/DuotonePlaceholder';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

export function ProShowsSection() {
  return (
    <section
      id="proshows"
      aria-labelledby="proshows-heading"
      data-reveal="section"
      className="poster-crease relative bg-red text-cream border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <SunburstRaysBg color="#8F1514" opacity={0.2} />
      <HindiPosterWatermark text={RETRO_SIGNAGE.proshowsWatermarkHi} tone="on-red" className="top-10" />
      <TransistorDialMotif className="hidden lg:block absolute -right-12 top-6 w-80 z-[1]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <div>
            <SectionHeading
              id="proshows-heading"
              eyebrow={SECTION_TITLES.proshows.eyebrow}
              title={SECTION_TITLES.proshows.title}
              subtitleHi={SECTION_TITLES.proshows.subtitleHi}
              tone="on-red"
            />
            <p className="-mt-5 mb-6 inline-block -rotate-1 border-2 border-charcoal bg-mustard px-3 py-1 text-xs font-bold tracking-[0.14em] text-charcoal uppercase shadow-[3px_3px_0_var(--charcoal)]">
              {RETRO_SIGNAGE.proshowsCheekyStamp}
            </p>
          </div>
          <div className="mb-8">
            <PosterButton to="/register" variant="mustard" size="sm">
              Book Pro-Show Pass
            </PosterButton>
          </div>
        </div>

        {/* Film-poster styled cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {PRO_SHOWS.map((slot) => (
            <article
              key={slot.id}
              className="poster-card-charcoal bg-cream text-charcoal flex flex-col p-4 relative overflow-hidden"
            >
              {/* Yellow misregistration accent edge */}
              <div
                className="misreg-layer pointer-events-none absolute top-2 right-2 z-20"
                aria-hidden="true"
              >
                <Starburst className="h-14 w-14" showTicks={false} />
              </div>

              <div className="border-2 border-charcoal bg-crimson text-cream px-3 py-1.5 flex items-center justify-between text-xs font-bold tracking-[0.18em] uppercase">
                <span>{slot.nightLabel}</span>
                <Mic2 className="h-4 w-4 text-mustard" aria-hidden="true" />
              </div>

              <div className="mt-3">
                <DuotonePlaceholder
                  label={slot.artistName}
                  spec={slot.posterSpec}
                  aspectClass="aspect-[4/5]"
                  variant="crimson-mustard"
                />
              </div>

              <div className="mt-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block border-2 border-charcoal bg-mustard px-2 py-0.5 text-[11px] font-bold tracking-widest uppercase text-charcoal">
                    {slot.genre}
                  </span>
                  <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-charcoal">
                    {slot.artistName}
                  </h3>
                  <p className="font-hindi text-sm font-semibold text-crimson" lang="hi">
                    {slot.titleHi}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">
                    {slot.teaserCopy}
                  </p>
                </div>

                <div className="mt-4 border-t-2 border-dashed border-charcoal pt-3 flex items-center justify-between text-xs font-bold tracking-wider uppercase text-crimson">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {slot.dateTime}
                  </span>
                  <Link
                    to="/schedule"
                    className="underline underline-offset-4 text-charcoal hover:text-crimson"
                  >
                    {slot.stage}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
