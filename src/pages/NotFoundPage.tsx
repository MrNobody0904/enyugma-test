import { SECTION_TITLES } from '../content/site';
import { Mandala } from '../components/motifs/Mandala';
import { PosterButton } from '../components/ui/PosterButton';
import { SectionHeading } from '../components/ui/SectionHeading';

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-red text-cream py-20 px-4 sm:px-6">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] opacity-25"
        aria-hidden="true"
      >
        <Mandala variant="procedural" strokeColor="#8F1514" className="h-full w-full" />
      </div>
      <div className="relative z-10 mx-auto max-w-2xl border-[3px] border-charcoal paper-surface p-8 sm:p-12 text-center shadow-poster-lg">
        <SectionHeading
          eyebrow={SECTION_TITLES.notFound.eyebrow}
          title={SECTION_TITLES.notFound.title}
          subtitleHi={SECTION_TITLES.notFound.subtitleHi}
          tone="on-cream"
          align="center"
        />
        <p className="text-base text-charcoal mb-8">{SECTION_TITLES.notFound.message}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <PosterButton to="/" variant="mustard">
            Return to Home
          </PosterButton>
          <PosterButton to="/events" variant="crimson">
            Browse Events
          </PosterButton>
        </div>
      </div>
    </section>
  );
}
