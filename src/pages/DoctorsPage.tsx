import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { doctorsData } from '../data/doctors';
import { useLanguage } from '../i18n/LanguageContext';

export function DoctorsPage() {
  const { t } = useLanguage();
  const isSingle = doctorsData.length === 1;

  return (
    <>
      <PageHeader
        eyebrow={t.doctors.eyebrow}
        heading={t.doctors.heading}
        lead={t.doctors.lead}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border pb-6">
            <p className="text-sm text-ink-muted max-w-2xl">
              {t.doctors.singleNotice}
            </p>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-ink-subtle tabular-nums shrink-0">
              {doctorsData.length} {t.doctors.countLabel}
            </p>
          </div>

          <div
            className={`mt-10 grid gap-6 ${
              isSingle ? 'grid-cols-1 max-w-4xl' : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {doctorsData.map((doctor, index) => (
              <Reveal key={doctor.id} delayMs={index * 60}>
                <article
                  className={`border border-border-strong bg-surface ${
                    isSingle ? 'md:grid md:grid-cols-12' : 'flex h-full flex-col'
                  }`}
                >
                  {/* Typographic Identity Block */}
                  <div
                    className={`border-b border-border bg-beige/40 p-6 sm:p-8 ${
                      isSingle
                        ? 'md:col-span-5 md:border-b-0 md:border-r flex flex-col justify-between'
                        : ''
                    }`}
                  >
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-accent-text tabular-nums">
                      0{index + 1}
                    </p>
                    <div className={isSingle ? 'mt-8 md:mt-0' : 'mt-5'}>
                      <h2 className="font-display text-3xl text-ink leading-tight">
                        {doctor.name ?? t.placeholders.doctorName}
                      </h2>
                      <p className="mt-2 text-sm font-medium text-ink-muted">
                        {doctor.specialisation ?? t.placeholders.specialisation}
                      </p>
                    </div>
                  </div>

                  {/* Credential Ledger */}
                  <div className={`p-6 sm:p-8 flex flex-col justify-between ${isSingle ? 'md:col-span-7' : 'flex-1'}`}>
                    <dl className="divide-y divide-border text-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-3 first:pt-0">
                        <dt className="text-ink-subtle shrink-0">{t.doctors.labelQualification}</dt>
                        <dd className="font-medium text-ink sm:text-right">
                          {doctor.qualification ?? t.placeholders.qualification}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-3">
                        <dt className="text-ink-subtle shrink-0">{t.doctors.labelSpecialisation}</dt>
                        <dd className="font-medium text-ink sm:text-right">
                          {doctor.specialisation ?? t.placeholders.specialisation}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-3">
                        <dt className="text-ink-subtle shrink-0">{t.doctors.labelRegNumber}</dt>
                        <dd className="font-medium text-ink tabular-nums sm:text-right">
                          {doctor.registrationNumber ?? t.placeholders.regNumber}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-3">
                        <dt className="text-ink-subtle shrink-0">{t.doctors.labelHours}</dt>
                        <dd className="text-ink-muted tabular-nums sm:text-right">
                          {doctor.consultationHours ?? t.placeholders.consultationHours}
                        </dd>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4 py-3 last:pb-0">
                        <dt className="text-ink-subtle shrink-0">{t.doctors.labelLanguages}</dt>
                        <dd className="text-ink-muted sm:text-right">
                          {doctor.languagesSpoken ?? t.placeholders.languagesSpoken}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 pt-5 border-t border-border">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 decoration-border-strong transition-colors hover:text-accent-text hover:decoration-accent"
                      >
                        {t.doctors.contactCta}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={100}>
            <p className="mt-10 border-l-2 border-accent pl-4 text-xs sm:text-[13px] text-ink-muted max-w-2xl leading-relaxed">
              {t.doctors.directoryFooterNote}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
