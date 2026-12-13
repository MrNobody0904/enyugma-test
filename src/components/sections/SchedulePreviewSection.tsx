import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { EVENT_CATEGORIES } from '../../content/events';
import { SAMPLE_SCHEDULE, SCHEDULE_DAYS, SCHEDULE_VENUES } from '../../content/schedule';
import { SECTION_TITLES } from '../../content/site';
import { downloadScheduleIcs } from '../../lib/ics';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

interface ScheduleTimelineSectionProps {
  compact?: boolean;
}

export function ScheduleTimelineSection({ compact = false }: ScheduleTimelineSectionProps) {
  const [activeDay, setActiveDay] = useState<'Day 1' | 'Day 2' | 'Day 3'>('Day 1');
  const [catFilter, setCatFilter] = useState<string>('ALL');
  const [venueFilter, setVenueFilter] = useState<string>('All Venues');

  const items = useMemo(() => {
    const list = SAMPLE_SCHEDULE.filter((slot) => {
      if (slot.day !== activeDay) return false;
      if (catFilter !== 'ALL' && slot.category !== catFilter) return false;
      if (venueFilter !== 'All Venues' && slot.venue !== venueFilter) return false;
      return true;
    });
    return compact ? list.slice(0, 4) : list;
  }, [activeDay, catFilter, venueFilter, compact]);

  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      data-reveal="section"
      className="relative bg-red text-cream border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="schedule-heading"
            eyebrow={SECTION_TITLES.schedule.eyebrow}
            title={SECTION_TITLES.schedule.title}
            subtitleHi={SECTION_TITLES.schedule.subtitleHi}
            tone="on-red"
          />
          {compact && (
            <div className="mb-8">
              <PosterButton to="/schedule" variant="cream" size="sm">
                Full 3-Day Schedule
              </PosterButton>
            </div>
          )}
        </div>

        {/* Day 1 / Day 2 / Day 3 Tabs */}
        <div role="tablist" aria-label="Festival days" className="grid grid-cols-3 gap-3 mb-6">
          {SCHEDULE_DAYS.map((d) => {
            const active = activeDay === d.key;
            return (
              <button
                key={d.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveDay(d.key)}
                className={`border-[3px] border-charcoal p-3 text-left transition-colors min-h-[60px] ${
                  active
                    ? 'bg-mustard text-charcoal shadow-poster-charcoal'
                    : 'bg-crimson text-cream hover:bg-charcoal'
                }`}
              >
                <span className="block font-display text-base sm:text-xl uppercase tracking-wider">
                  {d.label}
                </span>
                <span className="block text-[11px] font-bold tracking-widest uppercase opacity-90">
                  {d.dateNote}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category & Venue Filter Chips */}
        <div className="mb-8 flex flex-col lg:flex-row gap-4 justify-between border-[3px] border-charcoal bg-cream text-charcoal p-4 shadow-poster-charcoal">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-crimson mr-1">
              Category:
            </span>
            {(['ALL', 'Pro-Show', ...EVENT_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`border-2 border-charcoal px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  catFilter === cat
                    ? 'bg-charcoal text-mustard'
                    : 'bg-cream text-charcoal hover:bg-mustard'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-crimson mr-1">
              Venue:
            </span>
            {SCHEDULE_VENUES.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVenueFilter(v)}
                className={`border-2 border-charcoal px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  venueFilter === v
                    ? 'bg-crimson text-cream'
                    : 'bg-cream text-charcoal hover:bg-mustard'
                }`}
              >
                {v.replace(' · TBA', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical Poster Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-[4px] border-mustard space-y-5">
          {items.length === 0 ? (
            <div className="border-[3px] border-charcoal paper-surface p-6 text-charcoal shadow-poster-charcoal">
              <p className="font-bold uppercase tracking-wider">
                No scheduled slots match this category/venue filter on {activeDay}.
              </p>
            </div>
          ) : (
            items.map((slot) => (
              <article
                key={slot.id}
                className="relative poster-card-charcoal paper-surface p-5 text-charcoal"
              >
                {/* Timeline brass pin */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[34px] sm:-left-[50px] top-6 h-4 w-4 bg-mustard border-[3px] border-charcoal rotate-45"
                />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 border-2 border-charcoal bg-mustard px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-charcoal">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {slot.time}
                      </span>
                      <span className="bg-crimson px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-cream">
                        {slot.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-crimson">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {slot.venue}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl uppercase tracking-wide text-charcoal">
                      {slot.eventSlug ? (
                        <Link
                          to={`/events/${slot.eventSlug}`}
                          className="hover:text-crimson underline-offset-4 hover:underline"
                        >
                          {slot.title}
                        </Link>
                      ) : (
                        slot.title
                      )}
                    </h3>
                    <p className="font-hindi text-sm font-semibold text-crimson" lang="hi">
                      {slot.titleHi}
                    </p>
                    <p className="mt-1.5 text-sm text-charcoal">{slot.note}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => downloadScheduleIcs(slot)}
                    className="shrink-0 inline-flex items-center justify-center gap-2 border-2 border-charcoal bg-cream px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-charcoal shadow-[3px_3px_0_var(--crimson)] hover:bg-mustard min-h-[44px]"
                  >
                    <CalendarPlus className="h-4 w-4 text-crimson" aria-hidden="true" />
                    Add to Calendar (.ics)
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
