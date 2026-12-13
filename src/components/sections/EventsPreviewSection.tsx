import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { EVENT_CATEGORIES, SAMPLE_EVENTS, type EventCategory } from '../../content/events';
import { RETRO_SIGNAGE, SECTION_TITLES } from '../../content/site';
import { HindiPosterWatermark } from '../motifs/RetroBgLayers';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';
import { EventCard } from './EventCard';

interface EventsDirectoryProps {
  previewLimit?: number;
}

export function EventsDirectory({ previewLimit }: EventsDirectoryProps) {
  const [category, setCategory] = useState<'ALL' | EventCategory>('ALL');
  const [query, setQuery] = useState('');
  const [participation, setParticipation] = useState<'ALL' | 'Solo' | 'Team'>('ALL');
  const [feeFilter, setFeeFilter] = useState<'ALL' | 'FREE' | 'PAID'>('ALL');
  const [dayFilter, setDayFilter] = useState<'ALL' | 'Day 1' | 'Day 2' | 'Day 3'>('ALL');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_EVENTS.filter((evt) => {
      if (category !== 'ALL' && evt.category !== category) return false;
      if (participation !== 'ALL' && evt.participation !== participation) return false;
      if (feeFilter === 'FREE' && !evt.isFreeSample) return false;
      if (feeFilter === 'PAID' && evt.isFreeSample) return false;
      if (dayFilter !== 'ALL' && evt.day !== dayFilter) return false;
      if (
        q &&
        !evt.title.toLowerCase().includes(q) &&
        !evt.shortDesc.toLowerCase().includes(q) &&
        !evt.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, query, participation, feeFilter, dayFilter]);

  const displayed = previewLimit ? filtered.slice(0, previewLimit) : filtered;

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      data-reveal="section"
      className="paper-surface relative overflow-hidden border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <HindiPosterWatermark text={RETRO_SIGNAGE.eventsWatermarkHi} tone="on-cream" className="top-8" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="events-heading"
            eyebrow={SECTION_TITLES.events.eyebrow}
            title={SECTION_TITLES.events.title}
            subtitleHi={SECTION_TITLES.events.subtitleHi}
            tone="on-cream"
          />
          {previewLimit && (
            <div className="mb-8">
              <PosterButton to="/events" variant="crimson" size="sm">
                View All {SAMPLE_EVENTS.length} Events
              </PosterButton>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Event categories"
          className="flex flex-wrap gap-2 mb-5"
        >
          {(['ALL', ...EVENT_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`border-2 border-charcoal px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors min-h-[42px] ${
                  active
                    ? 'bg-crimson text-cream shadow-[3px_3px_0_var(--charcoal)]'
                    : 'bg-cream text-charcoal hover:bg-mustard'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search & Filters Bar */}
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 border-[3px] border-charcoal bg-cream p-4 shadow-poster-sm">
          <label className="relative flex items-center">
            <span className="sr-only">Search events</span>
            <Search className="absolute left-3 h-4 w-4 text-crimson" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search event title..."
              className="w-full border-2 border-charcoal bg-cream pl-9 pr-3 py-2 text-sm font-semibold text-charcoal placeholder:text-charcoal/60"
            />
          </label>

          <label className="flex flex-col text-[11px] font-bold uppercase tracking-widest text-crimson">
            <span>Participation</span>
            <select
              value={participation}
              onChange={(e) => setParticipation(e.target.value as 'ALL' | 'Solo' | 'Team')}
              className="mt-1 border-2 border-charcoal bg-cream px-3 py-2 text-sm font-bold text-charcoal"
            >
              <option value="ALL">Solo & Team</option>
              <option value="Solo">Solo Only</option>
              <option value="Team">Team Only</option>
            </select>
          </label>

          <label className="flex flex-col text-[11px] font-bold uppercase tracking-widest text-crimson">
            <span>Fee Tier (Sample)</span>
            <select
              value={feeFilter}
              onChange={(e) => setFeeFilter(e.target.value as 'ALL' | 'FREE' | 'PAID')}
              className="mt-1 border-2 border-charcoal bg-cream px-3 py-2 text-sm font-bold text-charcoal"
            >
              <option value="ALL">All Fee Tiers (TBA)</option>
              <option value="FREE">Free Sample Entry</option>
              <option value="PAID">Pass / Paid Sample</option>
            </select>
          </label>

          <label className="flex flex-col text-[11px] font-bold uppercase tracking-widest text-crimson">
            <span>Festival Day</span>
            <select
              value={dayFilter}
              onChange={(e) =>
                setDayFilter(e.target.value as 'ALL' | 'Day 1' | 'Day 2' | 'Day 3')
              }
              className="mt-1 border-2 border-charcoal bg-cream px-3 py-2 text-sm font-bold text-charcoal"
            >
              <option value="ALL">All 3 Days</option>
              <option value="Day 1">Day 1</option>
              <option value="Day 2">Day 2</option>
              <option value="Day 3">Day 3</option>
            </select>
          </label>
        </div>

        {/* Ticket Stub Grid */}
        {displayed.length === 0 ? (
          <div className="border-[3px] border-charcoal bg-cream p-8 text-center shadow-poster">
            <p className="font-display text-2xl uppercase text-crimson">
              No matching events on this bill
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('ALL');
                setQuery('');
                setParticipation('ALL');
                setFeeFilter('ALL');
                setDayFilter('ALL');
              }}
              className="mt-4 border-2 border-charcoal bg-mustard px-4 py-2 text-xs font-bold uppercase tracking-widest text-charcoal"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayed.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
