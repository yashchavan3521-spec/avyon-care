import { Link } from 'react-router-dom';
import { clinicConfig } from '../data/clinicConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/doctors', label: t.nav.doctors },
    { to: '/services', label: t.nav.services },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/patient-rights', label: t.footer.patientRightsLink },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-border bg-beige/45">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Identity */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex flex-col"
              aria-label="AVYON CARE — Home"
            >
              <span className="font-sans text-base font-semibold tracking-[0.14em] text-ink">
                AVYON <span className="font-normal text-accent-text">CARE</span>
              </span>
            </Link>
            <p className="mt-4 text-sm font-medium text-ink">
              {clinicConfig.clinicName ?? t.placeholders.clinicName}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
              {t.footer.prototypeNote}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-muted transition-colors hover:text-accent-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
              {t.footer.contactTitle}
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <div>
                <dt className="sr-only">{t.contact.labelAddress}</dt>
                <dd>{clinicConfig.address ?? t.placeholders.clinicAddress}</dd>
                <dd className="text-xs text-ink-subtle mt-0.5">
                  {clinicConfig.cityState ?? t.placeholders.cityState}
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.contact.labelPhone}</dt>
                <dd className="tabular-nums">
                  {clinicConfig.phone ?? t.placeholders.contactNumber}
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.contact.labelEmail}</dt>
                <dd className="break-words">
                  {clinicConfig.email ?? t.placeholders.emailAddress}
                </dd>
              </div>
              <div>
                <dt className="sr-only">{t.contact.labelHours}</dt>
                <dd>{clinicConfig.workingHours ?? t.placeholders.workingHours}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-subtle">
            <p className="tabular-nums">
              {t.footer.copyrightPrefix} {year}{' '}
              {clinicConfig.clinicName ?? t.placeholders.clinicName}. {t.footer.copyrightSuffix}
            </p>
            <Link
              to="/patient-rights"
              className="underline underline-offset-4 decoration-border-strong hover:text-ink"
            >
              {t.footer.patientRightsLink}
            </Link>
            <Link
              to="/privacy"
              className="underline underline-offset-4 decoration-border-strong hover:text-ink"
            >
              {t.footer.privacyLink}
            </Link>
          </div>

          <p className="text-xs tracking-[0.04em] text-ink-subtle">
            {t.footer.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
