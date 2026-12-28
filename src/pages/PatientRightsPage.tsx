import { Accordion } from '../components/Accordion';
import { PageHeader } from '../components/PageHeader';
import { RegulatoryReference } from '../components/RegulatoryReference';
import { Reveal } from '../components/Reveal';
import { clinicConfig } from '../data/clinicConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface PatientRightsPageProps {
  onNotify: (message: string) => void;
}

export function PatientRightsPage({ onNotify }: PatientRightsPageProps) {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.patientRights.eyebrow}
        heading={t.patientRights.heading}
        lead={t.patientRights.lead}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Informational Prototype Disclaimer */}
          <Reveal>
            <div className="mb-12 border-l-2 border-accent bg-beige/60 p-5 sm:p-6 max-w-4xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                {t.patientRights.noticeTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {t.patientRights.noticeBody}
              </p>
            </div>
          </Reveal>

          {/* 10 Numbered Patient Rights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-2xl sm:text-3xl text-ink pb-4 border-b border-ink">
                {t.patientRights.rightsSectionTitle}
              </h2>

              <ol className="divide-y divide-border border-b border-border">
                {t.patientRights.items.map((item, idx) => (
                  <li key={item.number}>
                    <Reveal delayMs={Math.min(idx * 30, 180)}>
                      <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5">
                        <div className="sm:col-span-2">
                          <span className="font-display text-2xl sm:text-[26px] text-accent-text tabular-nums leading-none">
                            {item.number}
                          </span>
                        </div>
                        <div className="sm:col-span-10">
                          <h3 className="text-base sm:text-[17px] font-medium text-ink leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-[65ch]">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>

              {/* Editable FAQ Accordion */}
              <Reveal delayMs={60}>
                <div className="mt-14">
                  <h2 className="font-display text-2xl sm:text-3xl text-ink mb-6">
                    {t.patientRights.faqTitle}
                  </h2>
                  <Accordion items={t.patientRights.faqs} />
                </div>
              </Reveal>
            </div>

            {/* Patient Grievances Sidebar */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <Reveal>
                  <div className="border border-border-strong bg-surface p-6 sm:p-7">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-accent-text">
                      {t.patientRights.grievanceEyebrow}
                    </p>
                    <h2 className="mt-2.5 font-display text-2xl text-ink leading-snug">
                      {t.patientRights.grievanceTitle}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {t.patientRights.grievanceLead}
                    </p>

                    <dl className="mt-6 divide-y divide-border border-t border-border text-sm">
                      <div className="py-4">
                        <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                          {t.patientRights.grievanceOfficerLabel}
                        </dt>
                        <dd className="mt-1.5 font-medium text-ink">
                          {clinicConfig.grievanceOfficer ?? t.placeholders.grievanceOfficer}
                        </dd>
                      </div>
                      <div className="py-4">
                        <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                          {t.patientRights.grievanceMethodLabel}
                        </dt>
                        <dd className="mt-1.5 font-medium text-ink">
                          {clinicConfig.grievanceMethod ?? t.placeholders.grievanceMethod}
                        </dd>
                      </div>
                      <div className="py-4 pb-0">
                        <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                          {t.patientRights.grievanceResponseLabel}
                        </dt>
                        <dd className="mt-1.5 font-medium text-ink">
                          {clinicConfig.grievanceResponseProcess ?? t.placeholders.grievanceResponse}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <RegulatoryReference onNotify={onNotify} />
    </>
  );
}
