import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Download, MapPin, MessageCircle, Phone, Trophy, Users } from 'lucide-react';
import { SAMPLE_EVENTS, type FestEvent } from '../content/events';
import { fetchEventBySlug } from '../lib/api';
import { DuotonePlaceholder } from '../components/ui/DuotonePlaceholder';
import { PosterButton } from '../components/ui/PosterButton';
import { EventCard } from '../components/sections/EventCard';

export default function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [event, setEvent] = useState<FestEvent | undefined>(() =>
    SAMPLE_EVENTS.find((e) => e.slug === slug),
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchEventBySlug(slug).then((found) => {
      setEvent(found);
      setLoading(false);
    });
  }, [slug]);

  if (!event && !loading) {
    return (
      <section className="bg-red text-cream py-20 px-4 text-center">
        <div className="mx-auto max-w-xl border-[3px] border-charcoal paper-surface text-charcoal p-8 shadow-poster-lg">
          <h1 className="font-display text-3xl uppercase text-crimson">Event Not Found</h1>
          <p className="mt-3 text-sm">This event slug is not listed in the sample directory.</p>
          <div className="mt-6">
            <PosterButton to="/events" variant="mustard">
              Back to Events
            </PosterButton>
          </div>
        </div>
      </section>
    );
  }

  if (!event) return null;

  const related = SAMPLE_EVENTS.filter(
    (e) => e.slug !== event.slug && (e.category === event.category || e.day === event.day),
  ).slice(0, 3);

  const downloadRulebook = () => {
    const text = [
      `ENYUGMA — SAMPLE RULEBOOK: ${event.title} (${event.titleHi})`,
      `Category: ${event.category}`,
      `Format: ${event.participation} (${event.teamSizeLabel})`,
      `Schedule: ${event.dateDisplay} · ${event.timeDisplay}`,
      `Venue: ${event.venue}`,
      `Prize Pool: ${event.prizePool}`,
      '',
      'ROUNDS:',
      ...event.rounds.map((r, i) => `${i + 1}. ${r}`),
      '',
      'RULES:',
      ...event.rules.map((r, i) => `${i + 1}. ${r}`),
      '',
      `ELIGIBILITY: ${event.eligibility}`,
      `NOTE: ${event.rulebookNote}`,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.slug}-rulebook-sample.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="paper-surface">
      {/* Banner Header */}
      <section className="bg-red text-cream border-b-[3px] border-charcoal py-10 sm:py-14 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-mustard hover:underline mb-6"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Events
          </Link>

          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="border-2 border-charcoal bg-mustard px-3 py-1 text-xs font-bold uppercase tracking-widest text-charcoal">
                  {event.category}
                </span>
                {event.isSample && (
                  <span className="border-2 border-charcoal bg-crimson px-3 py-1 text-xs font-bold uppercase tracking-widest text-cream">
                    SAMPLE EVENT
                  </span>
                )}
              </div>

              <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-cream section-title-ink">
                {event.title}
              </h1>
              <p className="mt-2 font-hindi text-xl text-mustard" lang="hi">
                {event.titleHi}
              </p>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-cream max-w-2xl">
                {event.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <PosterButton to={`/register?event=${event.slug}`} variant="mustard" size="lg">
                  Register for {event.title}
                </PosterButton>
                <PosterButton onClick={downloadRulebook} variant="cream" size="lg">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Rulebook (Sample)</span>
                </PosterButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <DuotonePlaceholder
                label={event.title}
                spec={event.imageSpec}
                aspectClass="aspect-[16/10]"
                variant="crimson-mustard"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="mx-auto max-w-7xl py-12 px-4 sm:px-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="border-[3px] border-charcoal bg-cream p-6 shadow-poster">
            <h2 className="font-display text-2xl uppercase text-crimson mb-3">Rounds & Format</h2>
            <ol className="list-decimal pl-5 space-y-2 text-base text-charcoal font-medium">
              {event.rounds.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ol>
          </div>

          <div className="border-[3px] border-charcoal bg-cream p-6 shadow-poster">
            <h2 className="font-display text-2xl uppercase text-crimson mb-3">Rules & Guidelines</h2>
            <ul className="list-disc pl-5 space-y-2 text-base text-charcoal font-medium">
              {event.rules.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
            <p className="mt-4 border-t-2 border-dashed border-charcoal/40 pt-3 text-sm font-bold text-crimson">
              Eligibility: <span className="text-charcoal font-medium">{event.eligibility}</span>
            </p>
          </div>
        </div>

        {/* Fact Sheet & Coordinators */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="border-[3px] border-charcoal bg-mustard text-charcoal p-6 shadow-poster">
            <h2 className="font-display text-2xl uppercase mb-4">Quick Ledger</h2>
            <dl className="space-y-3 text-sm font-bold">
              <div className="flex items-start gap-2.5">
                <Trophy className="h-4 w-4 text-crimson mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-crimson">Prize Pool</dt>
                  <dd>{event.prizePool}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="h-4 w-4 text-crimson mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-crimson">Team Size & Fee</dt>
                  <dd>
                    {event.teamSizeLabel} · Fee: {event.feeLabel}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="h-4 w-4 text-crimson mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-crimson">Date & Time</dt>
                  <dd>
                    {event.dateDisplay} · {event.timeDisplay}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-crimson mt-0.5 shrink-0" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-crimson">Venue</dt>
                  <dd>{event.venue}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="border-[3px] border-charcoal bg-crimson text-cream p-6 shadow-poster-charcoal">
            <h2 className="font-display text-2xl uppercase text-mustard mb-4">Coordinators (TBA)</h2>
            <div className="space-y-4">
              {event.coordinators.map((c) => (
                <div key={c.name} className="border-2 border-cream/30 bg-charcoal/40 p-3.5">
                  <p className="font-display text-lg uppercase">{c.name}</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-mustard">{c.role}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`tel:${c.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 border-2 border-charcoal bg-cream px-3 py-1.5 text-xs font-bold uppercase text-charcoal hover:bg-mustard"
                    >
                      <Phone className="h-3.5 w-3.5 text-crimson" /> Call
                    </a>
                    <a
                      href={c.whatsapp}
                      className="inline-flex items-center gap-1.5 border-2 border-charcoal bg-mustard px-3 py-1.5 text-xs font-bold uppercase text-charcoal hover:bg-gold"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-crimson" /> WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* Related Events */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <h2 className="font-display text-3xl uppercase text-charcoal mb-6">Related Events</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((evt) => (
            <EventCard key={evt.id} event={evt} />
          ))}
        </div>
      </section>
    </div>
  );
}
