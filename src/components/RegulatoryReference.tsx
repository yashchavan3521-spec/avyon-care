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
  const lastTriggerRef = useRef<HTMLElement | null>(null);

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

  const handleOpenPdfFallback = (doc: RegulatoryDocumentEntry) => {
    if (!doc.pdfUrl) {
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

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {regulatoryDocuments.map((doc, index) => (
            <Reveal key={doc.id} delayMs={index * 60}>
              <article className="group flex h-full flex-col border border-border-strong bg-surface transition-colors duration-200 hover:border-ink">
                {/* Verbatim screenshot container — displays the complete uncropped section */}
                <div className="relative flex flex-1 items-center justify-center border-b border-border bg-white p-3 sm:p-4">
                  {doc.imageUrl ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setSelectedDoc(doc);
                      }}
                      aria-label={`${t.regulatory.viewDocument}: ${doc.title[language]}`}
                      className="w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <img
                        src={doc.imageUrl}
                        alt={`${doc.pageLabel[language]} — ${doc.title[language]}`}
                        className="mx-auto h-auto max-h-[560px] w-full object-contain"
                        loading="lazy"
                      />
                    </button>
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border border-dashed border-border-strong bg-cream px-4 py-8 text-center">
                      <FileText className="h-6 w-6 text-ink-subtle mb-2.5" aria-hidden="true" strokeWidth={1.5} />
                      <p className="text-xs font-medium text-ink">
                        {t.regulatory.emptySlotHint}
                      </p>
                    </div>
                  )}
                </div>

                {/* Metadata & Actions */}
                <div className="flex flex-col p-5 sm:p-6 bg-surface">
                  <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-accent-text tabular-nums">
                    {doc.pageLabel[language]}
                  </p>
                  <h3 className="mt-2 font-display text-xl sm:text-2xl text-ink leading-snug">
                    {doc.title[language]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {doc.caption[language]}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 pt-4 border-t border-border">
                    <button
                      type="button"
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget;
                        setSelectedDoc(doc);
                      }}
                      className="inline-flex min-h-[42px] items-center gap-1.5 bg-ink px-4 text-xs sm:text-[13px] font-medium text-cream transition-colors hover:bg-accent cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.regulatory.viewDocument}
                    </button>

                    {doc.pdfUrl ? (
                      <a
                        href={doc.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1 text-xs sm:text-[13px] font-medium text-ink underline underline-offset-4 decoration-border-strong transition-colors hover:text-accent-text hover:decoration-accent"
                      >
                        {t.regulatory.openOriginalPdf}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleOpenPdfFallback(doc)}
                        className="inline-flex min-h-[42px] items-center gap-1 text-xs sm:text-[13px] font-medium text-ink underline underline-offset-4 decoration-border-strong transition-colors hover:text-accent-text hover:decoration-accent cursor-pointer"
                      >
                        {t.regulatory.openOriginalPdf}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={100}>
          <p className="mt-7 border-l-2 border-accent pl-4 text-xs sm:text-[13px] leading-relaxed text-ink-muted max-w-3xl">
            <span className="font-semibold text-ink">{t.regulatory.disclaimerLabel}: </span>
            {t.regulatory.disclaimer}
          </p>
        </Reveal>
      </div>

      {/* Full-Resolution Document Preview Modal — portal-rendered above sticky header */}
      {selectedDoc &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="doc-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/75 p-3 sm:p-6"
            onClick={() => setSelectedDoc(null)}
          >
            <div
              className="flex max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden border border-border-strong bg-surface"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-accent-text tabular-nums">
                    {selectedDoc.pageLabel[language]}
                  </p>
                  <h3 id="doc-modal-title" className="mt-1 font-display text-xl sm:text-2xl text-ink leading-snug">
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

              <div className="min-h-0 flex-1 overflow-y-auto bg-white p-4 sm:p-6">
                {selectedDoc.imageUrl ? (
                  <img
                    src={selectedDoc.imageUrl}
                    alt={`${selectedDoc.pageLabel[language]} — ${selectedDoc.title[language]}`}
                    className="mx-auto h-auto w-full border border-border"
                  />
                ) : (
                  <div className="border border-dashed border-border-strong bg-cream p-8 text-center">
                    <FileText className="mx-auto h-8 w-8 text-ink-subtle" strokeWidth={1.5} aria-hidden="true" />
                    <h4 className="mt-4 text-base font-medium text-ink">
                      {t.regulatory.modalEmptyHeading}
                    </h4>
                    <p className="mt-2 mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
                      {t.regulatory.modalEmptyBody}
                    </p>
                  </div>
                )}

                <p className="mt-5 text-sm leading-relaxed text-ink-muted border-t border-border pt-4">
                  {selectedDoc.caption[language]}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-cream px-5 py-3.5">
                {selectedDoc.pdfUrl ? (
                  <a
                    href={selectedDoc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 bg-accent px-4 text-xs sm:text-[13px] font-medium text-surface transition-colors hover:bg-accent-hover"
                  >
                    {t.regulatory.openOriginalPdf}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOpenPdfFallback(selectedDoc)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 bg-accent px-4 text-xs sm:text-[13px] font-medium text-surface transition-colors hover:bg-accent-hover cursor-pointer"
                  >
                    {t.regulatory.openOriginalPdf}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="inline-flex min-h-[42px] items-center border border-border-strong bg-surface px-4 text-xs sm:text-[13px] font-medium text-ink transition-colors hover:bg-beige cursor-pointer"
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
