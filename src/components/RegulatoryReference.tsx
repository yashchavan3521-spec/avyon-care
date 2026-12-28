import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Eye, FileText, X } from 'lucide-react';
import { regulatoryDocuments } from '../data/documents';
import { useLanguage } from '../i18n/LanguageContext';
import type { RegulatoryDocumentEntry } from '../types';
import { Reveal } from './Reveal';

interface RegulatoryReferenceProps {
  onNotify: (message: string) => void;
  compact?: boolean;
}

export function RegulatoryReference({ onNotify, compact = false }: RegulatoryReferenceProps) {
  const { language, t } = useLanguage();
  const [selectedDoc, setSelectedDoc] = useState<RegulatoryDocumentEntry | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedDoc) return;

    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDoc(null);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKey);
      lastTriggerRef.current?.focus();
    };
  }, [selectedDoc]);

  const handleOpenPdf = (doc: RegulatoryDocumentEntry) => {
    if (doc.pdfUrl) {
      window.open(doc.pdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      onNotify(t.regulatory.pdfNotAttachedToast);
    }
  };

  return (
    <section
      aria-labelledby="regulatory-reference-heading"
      className={compact ? 'py-16 sm:py-20 border-t border-border' : 'py-14 sm:py-20 border-t border-border'}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-accent-text">
              {t.regulatory.eyebrow}
            </p>
            <h2
              id="regulatory-reference-heading"
              className="mt-3 font-display text-3xl sm:text-4xl text-ink leading-[1.15]"
            >
              {t.regulatory.heading}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-ink-muted">
              {t.regulatory.lead}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {regulatoryDocuments.map((doc, index) => (
            <Reveal key={doc.id} delayMs={index * 60}>
              <article className="group flex h-full flex-col border border-border bg-surface transition-colors duration-200 hover:border-border-strong">
                {/* Document preview frame — displays real image if supplied, otherwise empty architectural placeholder */}
                <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-border bg-beige/45">
                  {doc.imageUrl ? (
                    <img
                      src={doc.imageUrl}
                      alt={doc.title[language]}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-5 editorial-grid-bg">
                      <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.08em] uppercase text-ink-subtle">
                        <span className="tabular-nums">{doc.pageLabel[language]}</span>
                        <FileText className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                      </div>

                      <div className="my-auto flex flex-col items-center justify-center border border-dashed border-border-strong bg-surface/90 px-4 py-8 text-center">
                        <FileText className="h-6 w-6 text-ink-subtle mb-2.5" aria-hidden="true" strokeWidth={1.5} />
                        <p className="text-xs font-medium text-ink">
                          {t.regulatory.emptySlotHint}
                        </p>
                        <p className="mt-1.5 text-[11px] text-ink-subtle leading-relaxed">
                          Maharashtra Clinical Establishments Bill, 2026
                        </p>
                      </div>

                      <div className="h-px w-full bg-border" aria-hidden="true" />
                    </div>
                  )}
                </div>

                {/* Caption & actions */}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-accent-text tabular-nums">
                    {doc.pageLabel[language]}
                  </p>
                  <h3 className="mt-2 text-base font-medium text-ink leading-snug">
                    {doc.title[language]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted flex-1">
                    {doc.caption[language]}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setSelectedDoc(doc);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 bg-ink px-3.5 text-xs font-medium text-cream transition-colors hover:bg-accent cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.regulatory.viewDocument}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenPdf(doc)}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-ink underline underline-offset-4 decoration-border-strong transition-colors hover:text-accent-text hover:decoration-accent cursor-pointer"
                    >
                      {t.regulatory.openOriginalPdf}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <p className="mt-7 border-l-2 border-accent pl-4 text-xs sm:text-[13px] leading-relaxed text-ink-muted max-w-3xl">
            <span className="font-semibold text-ink">{t.regulatory.disclaimerLabel}: </span>
            {t.regulatory.disclaimer}
          </p>
        </Reveal>
      </div>

      {/* Document Preview Modal — rendered via portal so sticky header never overlaps it */}
      {selectedDoc &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="doc-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 p-4 sm:p-6"
            onClick={() => setSelectedDoc(null)}
          >
            <div
              className="flex max-h-[calc(100dvh-2rem)] sm:max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden border border-border-strong bg-surface"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-accent-text">
                    {selectedDoc.pageLabel[language]}
                  </p>
                  <h3 id="doc-modal-title" className="mt-1 text-lg font-medium text-ink leading-snug">
                    {selectedDoc.title[language]}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  aria-label={t.regulatory.modalClose}
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-ink transition-colors hover:bg-beige cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
                {selectedDoc.imageUrl ? (
                  <img
                    src={selectedDoc.imageUrl}
                    alt={selectedDoc.title[language]}
                    className="mx-auto max-h-[60dvh] w-auto border border-border"
                  />
                ) : (
                  <div className="border border-dashed border-border-strong bg-cream p-6 sm:p-9 text-center">
                    <FileText className="mx-auto h-8 w-8 text-ink-subtle" strokeWidth={1.5} aria-hidden="true" />
                    <h4 className="mt-4 text-base font-medium text-ink">
                      {t.regulatory.modalEmptyHeading}
                    </h4>
                    <p className="mt-2 mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
                      {t.regulatory.modalEmptyBody}
                    </p>
                    <p className="mt-4 inline-block border border-border bg-surface px-3 py-1.5 text-xs text-ink-subtle break-words max-w-full">
                      {t.regulatory.modalFileHint}
                    </p>
                  </div>
                )}

                <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                  {selectedDoc.caption[language]}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-cream px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => handleOpenPdf(selectedDoc)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 bg-accent px-4 text-xs font-medium text-surface transition-colors hover:bg-accent-hover cursor-pointer"
                >
                  {t.regulatory.openOriginalPdf}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="inline-flex min-h-[40px] items-center border border-border-strong bg-surface px-4 text-xs font-medium text-ink transition-colors hover:bg-beige cursor-pointer"
                >
                  {t.regulatory.modalClose}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
