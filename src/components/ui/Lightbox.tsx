import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../../content/gallery';
import { DuotonePlaceholder } from './DuotonePlaceholder';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prev = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];
  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-charcoal/95 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery item ${current.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="paper-surface relative w-full max-w-3xl border-[3px] border-charcoal shadow-poster-lg p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-4 border-b-2 border-charcoal pb-3">
          <div>
            <span className="inline-block bg-crimson text-cream px-2 py-0.5 text-[11px] font-bold tracking-widest uppercase">
              {current.year} · {current.category}
            </span>
            <h3 className="mt-1 font-display text-2xl uppercase text-charcoal">{current.title}</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="border-2 border-charcoal bg-mustard p-2 text-charcoal hover:bg-crimson hover:text-cream min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <DuotonePlaceholder
          label={current.title}
          spec={current.photoSpec}
          aspectClass="aspect-[16/10]"
          variant="crimson-mustard"
        />

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm font-medium text-charcoal">{current.caption}</p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous gallery item"
              className="border-2 border-charcoal bg-cream px-3 py-2 font-bold text-xs uppercase hover:bg-mustard min-h-[44px] flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <span className="px-2 text-xs font-bold tracking-widest">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next gallery item"
              className="border-2 border-charcoal bg-cream px-3 py-2 font-bold text-xs uppercase hover:bg-mustard min-h-[44px] flex items-center gap-1"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
