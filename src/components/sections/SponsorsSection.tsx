import { FileDown, Sparkles } from 'lucide-react';
import { SECTION_TITLES } from '../../content/site';
import { SPONSOR_CTA, SPONSOR_TIERS } from '../../content/sponsors';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

interface SponsorsSectionProps {
  compact?: boolean;
}

export function SponsorsSection({ compact = false }: SponsorsSectionProps) {
  const titleSponsor = SPONSOR_TIERS.filter((s) => s.tier === 'Title');
  const poweredBy = SPONSOR_TIERS.filter((s) => s.tier === 'Powered By');
  const associates = SPONSOR_TIERS.filter((s) => s.tier === 'Associate');
  const partners = SPONSOR_TIERS.filter((s) => s.tier === 'Partner');

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      data-reveal="section"
      className="paper-surface relative border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="sponsors-heading"
            eyebrow={SECTION_TITLES.sponsors.eyebrow}
            title={SECTION_TITLES.sponsors.title}
            subtitleHi={SECTION_TITLES.sponsors.subtitleHi}
            tone="on-cream"
          />
          {compact && (
            <div className="mb-8">
              <PosterButton to="/sponsors" variant="crimson" size="sm">
                All Sponsor Plates
              </PosterButton>
            </div>
          )}
        </div>

        {/* Title Sponsor Plate */}
        <div className="mb-6">
          {titleSponsor.map((sp) => (
            <div
              key={sp.id}
              className="poster-card bg-mustard text-charcoal p-6 sm:p-8 text-center double-frame"
            >
              <span className="inline-block bg-crimson px-3 py-1 text-xs font-bold tracking-[0.2em] text-cream uppercase">
                {sp.tier} · {sp.nameHi}
              </span>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl uppercase">{sp.name}</h3>
              <p className="mt-1 text-sm font-bold text-charcoal">{sp.tagline}</p>
              <p className="mt-2 text-xs font-bold tracking-widest uppercase text-crimson">
                SLOT SPEC: {sp.logoSpec}
              </p>
            </div>
          ))}
        </div>

        {/* Powered By + Associate */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
          {[...poweredBy, ...associates].map((sp) => (
            <div
              key={sp.id}
              className="poster-card bg-cream text-charcoal p-5 flex flex-col justify-between text-center"
            >
              <div>
                <span className="inline-block border-2 border-charcoal bg-crimson px-2 py-0.5 text-[10px] font-bold tracking-[0.18em] text-cream uppercase">
                  {sp.tier}
                </span>
                <h3 className="mt-3 font-display text-xl uppercase text-charcoal">{sp.name}</h3>
                <p className="mt-1 text-xs font-semibold text-charcoal/85">{sp.tagline}</p>
              </div>
              <p className="mt-4 border-t-2 border-dashed border-charcoal/30 pt-2 text-[10px] font-bold uppercase tracking-widest text-crimson">
                {sp.logoSpec}
              </p>
            </div>
          ))}
        </div>

        {/* Partner tiers (media, food, gifting) */}
        {!compact && (
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            {partners.map((sp) => (
              <div
                key={sp.id}
                className="poster-card bg-cream text-charcoal p-5 text-center"
              >
                <span className="inline-block border-2 border-charcoal bg-mustard px-2.5 py-0.5 text-[11px] font-bold tracking-widest uppercase text-charcoal">
                  {sp.subCategory} {sp.tier}
                </span>
                <h3 className="mt-2 font-display text-xl uppercase">{sp.name}</h3>
                <p className="mt-1 text-xs font-medium text-charcoal">{sp.tagline}</p>
              </div>
            ))}
          </div>
        )}

        {/* Become a sponsor CTA + brochure download */}
        <div className="border-[3px] border-charcoal bg-crimson text-cream p-6 sm:p-8 shadow-poster-charcoal flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-mustard uppercase">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {SPONSOR_CTA.heading}
            </p>
            <p className="mt-2 text-base sm:text-lg font-medium text-cream">
              {SPONSOR_CTA.copy}
            </p>
            <p className="mt-2 text-xs font-bold tracking-wider uppercase text-mustard">
              {SPONSOR_CTA.brochureNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <PosterButton to="/contact?topic=sponsor" variant="mustard" size="md">
              {SPONSOR_CTA.ctaLabel}
            </PosterButton>
            <PosterButton
              onClick={() => {
                window.alert(SPONSOR_CTA.brochureNote);
              }}
              variant="cream"
              size="md"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{SPONSOR_CTA.brochureLabel}</span>
            </PosterButton>
          </div>
        </div>
      </div>
    </section>
  );
}
