import { POLICY_SUMMARIES, SAMPLE_FAQS } from '../../content/faq';
import { SECTION_TITLES } from '../../content/site';
import { Accordion } from '../ui/Accordion';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

interface FaqSectionProps {
  compact?: boolean;
}

export function FaqSection({ compact = false }: FaqSectionProps) {
  const entries = (compact ? SAMPLE_FAQS.slice(0, 4) : SAMPLE_FAQS).map((f) => ({
    id: f.id,
    tag: f.category,
    question: f.question,
    answer: f.answer,
  }));

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      data-reveal="section"
      className="paper-surface relative border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="faq-heading"
            eyebrow={SECTION_TITLES.faq.eyebrow}
            title={SECTION_TITLES.faq.title}
            subtitleHi={SECTION_TITLES.faq.subtitleHi}
            tone="on-cream"
          />
          {compact && (
            <div className="mb-8">
              <PosterButton to="/faq" variant="crimson" size="sm">
                All FAQs & Rules
              </PosterButton>
            </div>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <Accordion items={entries} />
          </div>

          <div className="lg:col-span-5 space-y-4">
            {POLICY_SUMMARIES.map((pol) => (
              <div
                key={pol.title}
                className="border-[3px] border-charcoal bg-cream p-5 shadow-poster-sm"
              >
                <h3 className="font-display text-lg uppercase text-crimson">{pol.title}</h3>
                <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-charcoal list-disc pl-5">
                  {pol.points.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
