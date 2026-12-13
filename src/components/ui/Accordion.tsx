import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionEntry {
  id: string;
  tag?: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionEntry[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const btnId = `accordion-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className="border-[3px] border-charcoal paper-surface shadow-poster-sm transition-transform"
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans font-bold text-base sm:text-lg text-charcoal hover:bg-mustard/40 transition-colors"
              >
                <span className="flex flex-col gap-1">
                  {item.tag && (
                    <span className="inline-block w-fit bg-crimson px-2 py-0.5 text-[10px] font-bold tracking-[0.18em] text-cream uppercase">
                      {item.tag}
                    </span>
                  )}
                  <span>{item.question}</span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-crimson transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="border-t-2 border-dashed border-charcoal/40 px-5 py-4 text-sm sm:text-base leading-relaxed text-charcoal"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
