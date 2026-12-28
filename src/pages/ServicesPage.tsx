import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { servicesData } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';
import type { ServiceCategoryKey } from '../types';

const CATEGORY_ORDER: ServiceCategoryKey[] = [
  'consultation',
  'diagnostic',
  'procedural',
  'facility',
];

export function ServicesPage() {
  const { language, t } = useLanguage();
  const [selected, setSelected] = useState<'all' | ServiceCategoryKey>('all');

  const visibleCategories =
    selected === 'all' ? CATEGORY_ORDER : [selected];

  return (
    <>
      <PageHeader
        eyebrow={t.services.eyebrow}
        heading={t.services.heading}
        lead={t.services.lead}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Category Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.services.allCategories}>
              <button
                type="button"
                aria-pressed={selected === 'all'}
                onClick={() => setSelected('all')}
                className={`min-h-[40px] border px-3.5 text-sm font-medium transition-colors cursor-pointer ${
                  selected === 'all'
                    ? 'border-ink bg-ink text-cream'
                    : 'border-border bg-surface text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                {t.services.allCategories}
              </button>
              {CATEGORY_ORDER.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected === cat}
                  onClick={() => setSelected(cat)}
                  className={`min-h-[40px] border px-3.5 text-sm font-medium transition-colors cursor-pointer ${
                    selected === cat
                      ? 'border-ink bg-ink text-cream'
                      : 'border-border bg-surface text-ink-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {t.services.categories[cat]}
                </button>
              ))}
            </div>

            <Link
              to="/pricing"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-accent-text underline underline-offset-4 decoration-accent/50 hover:decoration-accent shrink-0"
            >
              {t.services.pricingLink}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Categorised Entries */}
          <div className="mt-12 space-y-14">
            {visibleCategories.map((cat) => {
              const items = servicesData.filter((s) => s.category === cat);
              return (
                <Reveal key={cat}>
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
                      <h2 className="font-display text-2xl sm:text-3xl text-ink">
                        {t.services.categories[cat]}
                      </h2>
                      <span className="text-xs font-medium text-ink-subtle tabular-nums">
                        {items.length}
                      </span>
                    </div>

                    {items.length === 0 ? (
                      <p className="py-8 text-sm text-ink-muted">
                        {t.services.emptyCategoryNote}
                      </p>
                    ) : (
                      <div className="mt-0 divide-y divide-border border-b border-border bg-surface">
                        {items.map((item) => (
                          <article
                            key={item.id}
                            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 p-5 sm:p-6 transition-colors hover:bg-beige/25"
                          >
                            <div className="md:col-span-5">
                              <h3 className="text-base sm:text-[17px] font-medium text-ink leading-snug">
                                {item.name ?? t.placeholders.serviceName}
                              </h3>
                              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                                {item.description ? item.description[language] : t.placeholders.serviceDescription}
                              </p>
                            </div>
                            <div className="md:col-span-4 text-sm">
                              <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                                {t.services.labelNotes}
                              </p>
                              <p className="mt-1 text-ink-muted leading-relaxed">
                                {item.notes ? item.notes[language] : t.placeholders.serviceNotes}
                              </p>
                            </div>
                            <div className="md:col-span-3 md:text-right">
                              <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                                {t.services.labelFee}
                              </p>
                              <p className="mt-1 text-[15px] font-medium text-ink tabular-nums">
                                ₹{item.fee ?? t.placeholders.amount}
                              </p>
                              <p className="mt-0.5 text-[11px] text-ink-subtle">
                                {t.services.optionalFeeHint}
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
