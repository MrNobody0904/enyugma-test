import { ExternalLink, MapPin, Plane, Train, Building2 } from 'lucide-react';
import { REACH_DATA } from '../../content/reach';
import { SECTION_TITLES } from '../../content/site';
import { DuotonePlaceholder } from '../ui/DuotonePlaceholder';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

export function ReachSection() {
  return (
    <section
      id="reach"
      aria-labelledby="reach-heading"
      data-reveal="section"
      className="relative bg-red text-cream border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="reach-heading"
          eyebrow={SECTION_TITLES.reach.eyebrow}
          title={SECTION_TITLES.reach.title}
          subtitleHi={SECTION_TITLES.reach.subtitleHi}
          tone="on-red"
        />

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Static map placeholder + Open in Maps */}
          <div className="lg:col-span-6 border-[3px] border-charcoal paper-surface text-charcoal p-4 shadow-poster-charcoal">
            <DuotonePlaceholder
              label={REACH_DATA.campusName}
              spec={REACH_DATA.staticMapSpec}
              aspectClass="aspect-[16/10]"
              variant="red-cream"
            />

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg uppercase text-charcoal">
                  {REACH_DATA.campusName}
                </p>
                <p className="text-xs font-semibold text-charcoal/85">{REACH_DATA.addressLine}</p>
              </div>
              <PosterButton
                href={REACH_DATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="mustard"
                size="sm"
                className="shrink-0"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </PosterButton>
            </div>

            <div className="mt-4 border-t-2 border-dashed border-charcoal/40 pt-3 text-xs font-bold uppercase tracking-wider text-crimson">
              {REACH_DATA.campusMapNote}
            </div>
          </div>

          {/* Transit, Parking & Accommodation */}
          <div className="lg:col-span-6 space-y-4">
            {REACH_DATA.transit.map((t, idx) => {
              const Icon = idx === 0 ? Train : idx === 1 ? Plane : MapPin;
              return (
                <div
                  key={t.label}
                  className="border-[3px] border-charcoal paper-surface text-charcoal p-4 shadow-poster-charcoal flex items-start gap-4"
                >
                  <div className="border-2 border-charcoal bg-mustard p-2.5 text-charcoal shrink-0">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-crimson">
                      {t.label}
                    </p>
                    <h3 className="font-display text-xl uppercase text-charcoal">{t.value}</h3>
                    <p className="mt-1 text-sm text-charcoal">{t.detail}</p>
                  </div>
                </div>
              );
            })}

            <div className="grid gap-4 sm:grid-cols-2">
              {REACH_DATA.accommodation.map((acc) => (
                <div
                  key={acc.title}
                  className="border-[3px] border-charcoal bg-crimson text-cream p-4 shadow-poster-charcoal"
                >
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-mustard">
                    <Building2 className="h-4 w-4" aria-hidden="true" /> Stay Option
                  </p>
                  <h3 className="mt-1 font-display text-lg uppercase">{acc.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-cream/95">{acc.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
