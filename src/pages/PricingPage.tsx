import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { pricingData } from '../data/pricing';
import { useLanguage } from '../i18n/LanguageContext';
import type { ServiceCategoryKey } from '../types';

const CATEGORY_ORDER: ServiceCategoryKey[] = [
  'consultation',
  'diagnostic',
  'procedural',
  'facility',
];

export function PricingPage() {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | ServiceCategoryKey>('all');

  const filteredEntries = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return pricingData.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!normalized) return true;

      const serviceLabel = (entry.serviceName ?? t.placeholders.serviceName).toLowerCase();
      const descLabel = (
        entry.description ? entry.description[language] : t.placeholders.serviceDescription
      ).toLowerCase();
      const catLabel = t.pricing.categories[entry.category].toLowerCase();

      return (
        serviceLabel.includes(normalized) ||
        descLabel.includes(normalized) ||
        catLabel.includes(normalized)
      );
    });
  }, [category, language, query, t]);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <>
      <PageHeader
        eyebrow={t.pricing.eyebrow}
        heading={t.pricing.heading}
        lead={t.pricing.lead}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Search & Category Controls */}
          <div className="border border-border-strong bg-surface p-5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
              <div className="relative flex-1">
                <label htmlFor="rate-card-search" className="sr-only">
                  {t.pricing.searchLabel}
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-subtle"
                  aria-hidden="true"
                />
                <input
                  id="rate-card-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.pricing.searchPlaceholder}
                  className="h-11 w-full border border-border bg-cream pl-10 pr-10 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-ink focus:bg-surface focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center text-ink-subtle hover:text-ink cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={t.pricing.allCategories}
              >
                <button
                  type="button"
                  aria-pressed={category === 'all'}
                  onClick={() => setCategory('all')}
                  className={`min-h-[40px] border px-3.5 text-sm font-medium transition-colors cursor-pointer ${
                    category === 'all'
                      ? 'border-ink bg-ink text-cream'
                      : 'border-border bg-cream text-ink-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {t.pricing.allCategories}
                </button>
                {CATEGORY_ORDER.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`min-h-[40px] border px-3.5 text-sm font-medium transition-colors cursor-pointer ${
                      category === cat
                        ? 'border-ink bg-ink text-cream'
                        : 'border-border bg-cream text-ink-muted hover:border-ink hover:text-ink'
                    }`}
                  >
                    {t.pricing.categories[cat]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs text-ink-subtle">
              <p aria-live="polite" className="tabular-nums">
                {filteredEntries.length}{' '}
                {filteredEntries.length === 1 ? t.pricing.resultsSingular : t.pricing.resultsPlural}
              </p>
              {(query || category !== 'all') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-medium text-accent-text underline underline-offset-4 hover:text-ink cursor-pointer"
                >
                  {t.pricing.clearFilters}
                </button>
              )}
            </div>
          </div>

          {/* Rate List — Responsive cards on mobile, aligned ledger on desktop (no horizontal scroll) */}
          <div className="mt-8 border border-border-strong bg-surface">
              {/* Desktop Column Header */}
              <div
                aria-hidden="true"
                className="hidden md:grid md:grid-cols-12 gap-6 border-b border-ink bg-beige/55 px-6 py-3.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-ink"
              >
                <div className="md:col-span-4">{t.pricing.colService}</div>
                <div className="md:col-span-4">{t.pricing.colDescription}</div>
                <div className="md:col-span-2 text-right">{t.pricing.colCharge}</div>
                <div className="md:col-span-2 text-right">{t.pricing.colUpdated}</div>
              </div>

              {filteredEntries.length === 0 ? (
                <div className="px-6 py-14 text-center">
                  <h2 className="font-display text-2xl text-ink">
                    {t.pricing.noResultsTitle}
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted">
                    {t.pricing.noResultsBody}
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 inline-flex min-h-[44px] items-center bg-ink px-5 text-sm font-medium text-cream transition-colors hover:bg-accent cursor-pointer"
                  >
                    {t.pricing.clearFilters}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {filteredEntries.map((entry) => (
                    <li
                      key={entry.id}
                      className="p-5 sm:p-6 transition-colors hover:bg-beige/25"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 md:items-baseline">
                        {/* Service name + category tag */}
                        <div className="md:col-span-4">
                          <span className="inline-block border border-border bg-cream px-2 py-0.5 text-[10.5px] font-medium tracking-[0.08em] uppercase text-ink-subtle">
                            {t.pricing.categories[entry.category]}
                          </span>
                          <p className="mt-2 text-[16px] font-medium text-ink leading-snug">
                            {entry.serviceName ?? t.placeholders.serviceName}
                          </p>
                        </div>

                        {/* Description */}
                        <div className="md:col-span-4">
                          <p className="text-sm leading-relaxed text-ink-muted">
                            {entry.description
                              ? entry.description[language]
                              : t.placeholders.serviceDescription}
                          </p>
                        </div>

                        {/* Charge & Updated — adapts cleanly into a horizontal pair on mobile */}
                        <div className="mt-2 pt-3 border-t border-border/80 flex items-baseline justify-between gap-4 md:mt-0 md:pt-0 md:border-t-0 md:col-span-4 md:grid md:grid-cols-2 md:gap-6">
                          <div className="md:text-right">
                            <p className="md:hidden text-[10.5px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                              {t.pricing.colCharge}
                            </p>
                            <p className="text-[16px] sm:text-[17px] font-semibold text-accent-text tabular-nums">
                              {t.pricing.currencyPrefix}
                              {entry.amount ?? t.placeholders.amount}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="md:hidden text-[10.5px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                              {t.pricing.lastUpdatedLabel}
                            </p>
                            <p className="text-xs sm:text-[13px] text-ink-subtle tabular-nums">
                              {entry.lastUpdated ?? t.placeholders.lastUpdatedDate}
                            </p>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

          {/* Mandatory Rate Card Disclaimer Note */}
          <Reveal delayMs={80}>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 border-l-2 border-accent bg-beige/55 p-5 sm:p-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-ink">
                  {t.pricing.rateNoteLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted max-w-2xl">
                  {t.pricing.rateNote}
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-ink bg-transparent px-5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                {t.pricing.contactPrompt}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
