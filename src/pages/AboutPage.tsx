import { Accordion } from '../components/Accordion';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { clinicConfig } from '../data/clinicConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.about.eyebrow}
        heading={t.about.heading}
        lead={t.about.lead}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main column */}
            <div className="lg:col-span-7 space-y-12">
              <Reveal>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl text-ink">
                    {t.about.overviewTitle}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink">
                    {clinicConfig.clinicName ?? t.placeholders.clinicName}
                  </p>
                  <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-ink-muted">
                    {t.placeholders.clinicOverview}
                  </p>
                  <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-muted">
                    {t.placeholders.aboutBody}
                  </p>
                </div>
              </Reveal>

              <Reveal delayMs={60}>
                <div className="border-t border-border pt-10">
                  <h2 className="font-display text-2xl sm:text-3xl text-ink">
                    {t.about.facilitiesTitle}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                    {t.placeholders.facilityOverview}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border">
                    {t.about.facilitySlots.map((slot, index) => (
                      <li key={slot} className="bg-surface p-4 text-sm text-ink flex items-start gap-3">
                        <span className="text-[11px] font-medium text-accent-text tabular-nums mt-0.5">
                          0{index + 1}
                        </span>
                        <span className="leading-snug">{slot}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delayMs={100}>
                <div className="border-t border-border pt-10">
                  <h2 className="font-display text-2xl sm:text-3xl text-ink">
                    {t.about.generalTitle}
                  </h2>
                  <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-ink-muted">
                    {t.placeholders.generalInfo}
                  </p>
                </div>
              </Reveal>

              <Reveal delayMs={120}>
                <div className="border-t border-border pt-10">
                  <h2 className="font-display text-2xl sm:text-3xl text-ink mb-6">
                    {t.about.faqTitle}
                  </h2>
                  <Accordion items={t.about.faqs} />
                </div>
              </Reveal>
            </div>

            {/* Sticky summary column */}
            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-24 space-y-6">
                <Reveal>
                  <div className="border border-border-strong bg-surface p-6 sm:p-7">
                    <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-accent-text">
                      {t.about.hoursTitle}
                    </h2>
                    <dl className="mt-5 divide-y divide-border text-sm">
                      <div className="py-3.5 first:pt-0">
                        <dt className="text-xs uppercase tracking-[0.08em] text-ink-subtle">
                          {t.about.daysLabel}
                        </dt>
                        <dd className="mt-1 font-medium text-ink">
                          {clinicConfig.workingDays ?? t.placeholders.workingDays}
                        </dd>
                      </div>
                      <div className="py-3.5">
                        <dt className="text-xs uppercase tracking-[0.08em] text-ink-subtle">
                          {t.about.hoursLabel}
                        </dt>
                        <dd className="mt-1 font-medium text-ink tabular-nums">
                          {clinicConfig.workingHours ?? t.placeholders.workingHours}
                        </dd>
                      </div>
                      <div className="py-3.5">
                        <dt className="text-xs uppercase tracking-[0.08em] text-ink-subtle">
                          {t.about.appointmentsLabel}
                        </dt>
                        <dd className="mt-1 font-medium text-ink">
                          {clinicConfig.appointmentNote ?? t.placeholders.appointmentNote}
                        </dd>
                      </div>
                      <div className="py-3.5">
                        <dt className="text-xs uppercase tracking-[0.08em] text-ink-subtle">
                          {t.about.registrationLabel}
                        </dt>
                        <dd className="mt-1 font-medium text-ink tabular-nums">
                          {clinicConfig.registrationId ?? t.placeholders.registrationId}
                        </dd>
                      </div>
                      <div className="py-3.5">
                        <dt className="text-xs uppercase tracking-[0.08em] text-ink-subtle">
                          {t.about.addressLabel}
                        </dt>
                        <dd className="mt-1 text-ink">
                          {clinicConfig.address ?? t.placeholders.clinicAddress}
                        </dd>
                        <dd className="mt-0.5 text-xs text-ink-subtle">
                          {clinicConfig.cityState ?? t.placeholders.cityState}
                        </dd>
                      </div>
                      <div className="py-3.5 last:pb-0">
                        <dt className="text-xs uppercase tracking-[0.08em] text-ink-subtle">
                          {t.about.contactLabel}
                        </dt>
                        <dd className="mt-1 font-medium text-ink tabular-nums">
                          {clinicConfig.phone ?? t.placeholders.contactNumber}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </Reveal>

                <Reveal delayMs={80}>
                  <div className="border-l-2 border-accent bg-beige/60 p-5">
                    <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                      {t.about.templateNoteTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {t.about.templateNoteBody}
                    </p>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
