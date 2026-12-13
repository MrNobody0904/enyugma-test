import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import type { FestEvent } from '../../content/events';
import { TicketStub } from '../motifs/TicketStub';

interface EventCardProps {
  event: FestEvent;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <TicketStub
      variant="cream"
      serial={`${event.day} · ${event.feeLabel}`}
      stubFooter={
        <Link
          to={`/events/${event.slug}`}
          className="inline-flex items-center gap-1.5 text-crimson hover:text-charcoal font-bold uppercase tracking-widest"
        >
          <span>View Rules</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      }
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="border-2 border-charcoal bg-mustard px-2.5 py-0.5 text-[11px] font-bold tracking-[0.16em] text-charcoal uppercase">
          {event.category}
        </span>
        {event.isSample && (
          <span className="bg-crimson px-2 py-0.5 text-[10px] font-bold tracking-widest text-cream uppercase">
            SAMPLE
          </span>
        )}
      </div>

      <h3 className="font-display text-2xl leading-tight tracking-wide text-charcoal uppercase">
        <Link to={`/events/${event.slug}`} className="hover:text-crimson transition-colors">
          {event.title}
        </Link>
      </h3>
      <p className="font-hindi text-sm font-semibold text-crimson mt-0.5" lang="hi">
        {event.titleHi}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-charcoal">{event.shortDesc}</p>

      <dl className="mt-4 space-y-1.5 text-xs font-bold tracking-wider uppercase text-charcoal/90">
        <div className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
          <dt className="sr-only">Format</dt>
          <dd>
            {event.participation} · {event.teamSizeLabel}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-crimson shrink-0" aria-hidden="true" />
          <dt className="sr-only">Venue</dt>
          <dd>{event.venue}</dd>
        </div>
      </dl>
    </TicketStub>
  );
}
