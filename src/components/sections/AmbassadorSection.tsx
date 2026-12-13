import { CheckCircle2, Megaphone } from 'lucide-react';
import { AMBASSADOR_COPY } from '../../content/site';
import { Mandala } from '../motifs/Mandala';
import { TruckArtCrown } from '../motifs/RetroBgLayers';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

export function AmbassadorSection() {
  return (
    <section
      id="ambassador"
      aria-labelledby="ambassador-heading"
      data-reveal="section"
      className="relative overflow-hidden bg-crimson text-cream border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <div
        className="pointer-events-none absolute -left-28 top-1/2 -translate-y-1/2 h-96 w-96 opacity-15"
        aria-hidden="true"
      >
        <Mandala variant="procedural" strokeColor="#F5CB20" className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <TruckArtCrown className="-mb-2 animate-retro-bob" />
        <div className="border-[3px] border-charcoal bg-red p-6 sm:p-10 shadow-poster-charcoal">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              id="ambassador-heading"
              eyebrow={AMBASSADOR_COPY.eyebrow}
              title={AMBASSADOR_COPY.title}
              subtitleHi={AMBASSADOR_COPY.subtitleHi}
              tone="on-red"
            />
            <p className="text-base sm:text-lg leading-relaxed text-cream font-medium">
              {AMBASSADOR_COPY.description}
            </p>
          </div>

          <div className="lg:col-span-5 border-[3px] border-charcoal paper-surface text-charcoal p-6 shadow-poster-charcoal">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-crimson uppercase mb-3">
              <Megaphone className="h-4 w-4" aria-hidden="true" />
              AMBASSADOR & VOLUNTEER PERKS
            </p>
            <ul className="space-y-2.5 text-sm font-semibold text-charcoal mb-6">
              {AMBASSADOR_COPY.perks.map((perk, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-crimson shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <PosterButton to={AMBASSADOR_COPY.ctaTo} variant="mustard" size="md" className="flex-1">
                {AMBASSADOR_COPY.ambassadorCta}
              </PosterButton>
              <PosterButton
                to="/contact?topic=volunteer"
                variant="crimson"
                size="md"
                className="flex-1"
              >
                {AMBASSADOR_COPY.volunteerCta}
              </PosterButton>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
