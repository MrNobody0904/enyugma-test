import { Check } from 'lucide-react';
import { PASSES } from '../../content/passes';
import { RETRO_SIGNAGE, SECTION_TITLES } from '../../content/site';
import { SunburstRaysBg } from '../motifs/RetroBgLayers';
import { TicketStub } from '../motifs/TicketStub';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

export function PassesSection() {
  return (
    <section
      id="passes"
      aria-labelledby="passes-heading"
      data-reveal="section"
      className="poster-crease relative overflow-hidden bg-red text-cream border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <SunburstRaysBg color="#8F1514" opacity={0.18} />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="passes-heading"
            eyebrow={SECTION_TITLES.passes.eyebrow}
            title={SECTION_TITLES.passes.title}
            subtitleHi={SECTION_TITLES.passes.subtitleHi}
            tone="on-red"
          />
          <p className="mb-8 inline-block rotate-1 border-2 border-charcoal bg-mustard px-3.5 py-1.5 font-hindi text-sm font-bold text-charcoal shadow-[4px_4px_0_var(--charcoal)]" lang="hi">
            {RETRO_SIGNAGE.passesCheekyStamp}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {PASSES.map((pass) => (
            <TicketStub
              key={pass.id}
              variant={pass.recommended ? 'mustard' : 'cream'}
              serial={pass.code}
              stubFooter={
                <span className="text-xs font-bold uppercase tracking-widest">
                  {pass.validity}
                </span>
              }
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="border-2 border-charcoal bg-crimson px-2.5 py-0.5 text-[10px] font-bold tracking-[0.18em] text-cream uppercase">
                  {pass.badge}
                </span>
              </div>

              <h3 className="font-display text-2xl uppercase tracking-wide text-charcoal">
                {pass.name}
              </h3>
              <p className="font-hindi text-sm font-semibold text-crimson" lang="hi">
                {pass.nameHi}
              </p>

              <p className="mt-4 inline-block border-2 border-charcoal bg-charcoal px-3 py-1 font-display text-2xl tracking-wider text-mustard">
                {pass.priceLabel}
              </p>

              <ul className="mt-4 space-y-2 text-sm font-medium text-charcoal">
                {pass.perks.map((perk, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-crimson shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <PosterButton
                  to={`/register?pass=${pass.id}`}
                  variant={pass.recommended ? 'charcoal' : 'crimson'}
                  size="md"
                  className="w-full"
                >
                  Select {pass.name.split(' ')[0]} Pass
                </PosterButton>
              </div>
            </TicketStub>
          ))}
        </div>
      </div>
    </section>
  );
}
