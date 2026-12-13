import { useMemo, useState } from 'react';
import { Expand, Film } from 'lucide-react';
import { GALLERY_ITEMS, GALLERY_YEARS, VIDEO_REEL_SLOT } from '../../content/gallery';
import { SECTION_TITLES } from '../../content/site';
import { DuotonePlaceholder } from '../ui/DuotonePlaceholder';
import { Lightbox } from '../ui/Lightbox';
import { PosterButton } from '../ui/PosterButton';
import { SectionHeading } from '../ui/SectionHeading';

interface GallerySectionProps {
  compact?: boolean;
}

export function GallerySection({ compact = false }: GallerySectionProps) {
  const [year, setYear] = useState<(typeof GALLERY_YEARS)[number]>('ALL');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = useMemo(() => {
    const filtered = year === 'ALL' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.year === year);
    return compact ? filtered.slice(0, 3) : filtered;
  }, [year, compact]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      data-reveal="section"
      className="relative bg-red text-cream border-b-[3px] border-charcoal py-14 sm:py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="gallery-heading"
            eyebrow={SECTION_TITLES.gallery.eyebrow}
            title={SECTION_TITLES.gallery.title}
            subtitleHi={SECTION_TITLES.gallery.subtitleHi}
            tone="on-red"
          />
          {compact && (
            <div className="mb-8">
              <PosterButton to="/gallery" variant="mustard" size="sm">
                Open Full Gallery
              </PosterButton>
            </div>
          )}
        </div>

        {/* Year switcher */}
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by edition">
          {GALLERY_YEARS.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              aria-pressed={year === y}
              className={`border-2 border-charcoal px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] min-h-[42px] ${
                year === y
                  ? 'bg-mustard text-charcoal shadow-[3px_3px_0_var(--charcoal)]'
                  : 'bg-crimson text-cream hover:bg-charcoal'
              }`}
            >
              {y}
            </button>
          ))}
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {items.map((item, idx) => (
            <div key={item.id} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group block w-full text-left poster-card-charcoal bg-cream text-charcoal p-3 focus-visible:outline-mustard"
                aria-label={`Open ${item.title} in lightbox`}
              >
                <div className="relative">
                  <DuotonePlaceholder
                    label={item.title}
                    spec={item.photoSpec}
                    aspectClass={
                      item.aspect === 'tall'
                        ? 'aspect-[4/5]'
                        : item.aspect === 'square'
                          ? 'aspect-square'
                          : 'aspect-[16/10]'
                    }
                    variant="red-cream"
                  />
                  <span className="absolute right-2 top-2 border-2 border-charcoal bg-mustard p-1.5 text-charcoal opacity-90 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg uppercase text-charcoal">{item.title}</h3>
                    <p className="text-xs font-medium text-charcoal/85">{item.caption}</p>
                  </div>
                  <span className="shrink-0 bg-crimson px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-cream">
                    {item.category}
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Video Reel Slot */}
        {!compact && (
          <div className="mt-10 border-[3px] border-charcoal bg-charcoal text-cream p-6 sm:p-8 shadow-poster-mustard flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-mustard uppercase">
                <Film className="h-4 w-4" aria-hidden="true" />
                {VIDEO_REEL_SLOT.eyebrow}
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl uppercase text-cream">
                {VIDEO_REEL_SLOT.title}
              </h3>
              <p className="mt-2 text-sm text-cream/90 max-w-2xl">
                {VIDEO_REEL_SLOT.description}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-mustard">
                {VIDEO_REEL_SLOT.specs}
              </p>
            </div>
            <div className="border-2 border-dashed border-mustard px-6 py-8 text-center shrink-0">
              <span className="font-display text-lg uppercase text-mustard">16:9 REEL SLOT</span>
            </div>
          </div>
        )}
      </div>

      <Lightbox
        items={items}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
