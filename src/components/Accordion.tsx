import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { AccordionItem } from '../i18n/translations';

interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-btn-${item.id}`;

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
              className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accent-text cursor-pointer"
            >
              <span className="text-[15px] sm:text-base font-medium text-ink leading-snug">
                {item.question}
              </span>
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center border border-border text-ink-muted"
                aria-hidden="true"
              >
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              className="accordion-content"
            >
              <div className="accordion-inner">
                <p className="pb-5 pr-8 text-[15px] leading-relaxed text-ink-muted max-w-[68ch]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
