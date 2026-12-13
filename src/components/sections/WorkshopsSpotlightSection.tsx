import { Clock, Cpu, Users } from 'lucide-react';
import { WORKSHOPS_SPOTLIGHT } from '../../content/site';
import { JaaliDivider } from '../motifs/JaaliDivider';
import { Starburst } from '../motifs/Starburst';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

export function WorkshopsSpotlightSection() {
  const { hackathon, workshops } = WORKSHOPS_SPOTLIGHT;

  return (
    <section
      id="workshops"
      aria-labelledby="workshops-heading"
      data-reveal="section"
      className="paper-surface relative border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="workshops-heading"
          eyebrow={WORKSHOPS_SPOTLIGHT.eyebrow}
          title={WORKSHOPS_SPOTLIGHT.title}
          subtitleHi={WORKSHOPS_SPOTLIGHT.subtitleHi}
          tone="on-cream"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Flagship Hackathon Spotlight Block */}
          <article className="lg:col-span-7 poster-card-charcoal bg-crimson text-cream p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between">
            <div
              className="pointer-events-none absolute -right-14 -top-14 opacity-15"
              aria-hidden="true"
            >
              <Starburst className="h-56 w-56" showTicks={false} />
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="border-2 border-charcoal bg-mustard px-3 py-1 text-xs font-bold tracking-[0.18em] text-charcoal uppercase">
                  {hackathon.tag}
                </span>
                <span className="border-2 border-cream/50 px-2.5 py-1 text-[11px] font-bold tracking-widest text-cream uppercase">
                  {WORKSHOPS_SPOTLIGHT.badge}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-mustard">
                {hackathon.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-cream">{hackathon.summary}</p>

              <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-bold uppercase tracking-wider">
                <div className="border-2 border-cream/40 bg-charcoal/50 p-3">
                  <dt className="text-mustard flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Duration
                  </dt>
                  <dd className="mt-1 text-cream">{hackathon.duration}</dd>
                </div>
                <div className="border-2 border-cream/40 bg-charcoal/50 p-3">
                  <dt className="text-mustard flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" /> Seats
                  </dt>
                  <dd className="mt-1 text-cream">{hackathon.seats}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1 border-2 border-cream/40 bg-charcoal/50 p-3">
                  <dt className="text-mustard flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" /> Speakers
                  </dt>
                  <dd className="mt-1 text-cream">{hackathon.speakerSlot}</dd>
                </div>
              </dl>
            </div>

            <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-cream/30 pt-5">
              <span className="text-xs font-bold tracking-widest uppercase text-mustard">
                {hackathon.venue}
              </span>
              <PosterButton to={hackathon.ctaTo} variant="mustard" size="md">
                {hackathon.ctaLabel}
              </PosterButton>
            </div>
          </article>

          {/* Two Workshop Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {workshops.map((ws) => (
              <article
                key={ws.id}
                className="poster-card bg-cream text-charcoal p-5 sm:p-6 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="bg-crimson px-2.5 py-0.5 text-[11px] font-bold tracking-widest text-cream uppercase">
                      {ws.duration}
                    </span>
                    <span className="border-2 border-charcoal bg-mustard px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-charcoal uppercase">
                      {ws.seats}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-wide text-charcoal">
                    {ws.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">{ws.description}</p>
                </div>

                <div className="mt-4 border-t-2 border-dashed border-charcoal/40 pt-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-crimson">{ws.speaker}</span>
                  <PosterButton to="/register" variant="crimson" size="sm">
                    Reserve Slot
                  </PosterButton>
                </div>
              </article>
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
