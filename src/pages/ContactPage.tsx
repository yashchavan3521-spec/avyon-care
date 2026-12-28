import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { clinicConfig } from '../data/clinicConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface ContactPageProps {
  onNotify: (message: string) => void;
}

export function ContactPage({ onNotify }: ContactPageProps) {
  const { t } = useLanguage();

  const handleAction = (href: string | null, external = false) => {
    if (!href) {
      onNotify(t.contact.placeholderActionToast);
      return;
    }
    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = href;
    }
  };

  const telHref = clinicConfig.phone ? `tel:${clinicConfig.phone.replace(/\s+/g, '')}` : null;
  const whatsappHref = clinicConfig.whatsappNumber
    ? `https://wa.me/${clinicConfig.whatsappNumber.replace(/[^\d]/g, '')}`
    : null;
  const emailHref = clinicConfig.email ? `mailto:${clinicConfig.email}` : null;
  const directionsHref = clinicConfig.directionsUrl ?? null;

  return (
    <>
      <PageHeader
        eyebrow={t.contact.eyebrow}
        heading={t.contact.heading}
        lead={t.contact.lead}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Contact Details Card */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="border border-border-strong bg-surface p-6 sm:p-8">
                  <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-accent-text">
                    {t.contact.detailsTitle}
                  </h2>

                  <dl className="mt-6 divide-y divide-border text-sm">
                    <div className="py-3.5 first:pt-0">
                      <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                        {t.contact.labelClinic}
                      </dt>
                      <dd className="mt-1 font-display text-2xl text-ink">
                        {clinicConfig.clinicName ?? t.placeholders.clinicName}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                        {t.contact.labelAddress}
                      </dt>
                      <dd className="mt-1 text-[15px] text-ink leading-relaxed">
                        {clinicConfig.address ?? t.placeholders.clinicAddress}
                      </dd>
                      <dd className="mt-0.5 text-xs text-ink-subtle">
                        {clinicConfig.cityState ?? t.placeholders.cityState}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                        {t.contact.labelPhone}
                      </dt>
                      <dd className="mt-1 text-[15px] font-medium text-ink tabular-nums">
                        {clinicConfig.phone ?? t.placeholders.contactNumber}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                        {t.contact.labelEmail}
                      </dt>
                      <dd className="mt-1 text-[15px] font-medium text-ink break-words">
                        {clinicConfig.email ?? t.placeholders.emailAddress}
                      </dd>
                    </div>
                    <div className="py-3.5 last:pb-0">
                      <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-ink-subtle">
                        {t.contact.labelHours}
                      </dt>
                      <dd className="mt-1 text-[15px] font-medium text-ink tabular-nums">
                        {clinicConfig.workingHours ?? t.placeholders.workingHours}
                      </dd>
                      <dd className="mt-0.5 text-xs text-ink-subtle">
                        {clinicConfig.workingDays ?? t.placeholders.workingDays}
                      </dd>
                    </div>
                  </dl>

                  {/* Action Buttons */}
                  <div className="mt-7 grid grid-cols-2 gap-3 pt-6 border-t border-border">
                    <button
                      type="button"
                      onClick={() => handleAction(telHref)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-accent px-4 text-sm font-medium text-surface transition-colors hover:bg-accent-hover cursor-pointer"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.contact.btnCall}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAction(whatsappHref, true)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-ink px-4 text-sm font-medium text-cream transition-colors hover:bg-ink/85 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.contact.btnWhatsApp}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAction(emailHref)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-border-strong bg-cream px-4 text-sm font-medium text-ink transition-colors hover:border-ink cursor-pointer"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.contact.btnEmail}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAction(directionsHref, true)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-ink bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-cream cursor-pointer"
                    >
                      <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t.contact.btnDirections}
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Map Embed Placeholder */}
            <div className="lg:col-span-7">
              <Reveal delayMs={80}>
                <div className="flex h-full flex-col border border-border-strong bg-surface">
                  <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
                    <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                      {t.contact.mapTitle}
                    </h2>
                    <MapPin className="h-4 w-4 text-accent-text shrink-0" aria-hidden="true" />
                  </div>

                  {clinicConfig.mapEmbedUrl ? (
                    <iframe
                      title={clinicConfig.clinicName ?? t.placeholders.clinicName}
                      src={clinicConfig.mapEmbedUrl}
                      className="min-h-[360px] w-full flex-1 border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <div className="flex min-h-[340px] sm:min-h-[440px] flex-1 flex-col items-center justify-center p-8 text-center editorial-grid-bg">
                      <div className="max-w-md border border-dashed border-border-strong bg-surface/95 p-7 sm:p-8">
                        <MapPin
                          className="mx-auto h-7 w-7 text-accent-text"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <h3 className="mt-4 font-display text-2xl text-ink leading-snug">
                          {t.contact.mapInactiveTitle}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                          {t.contact.mapInactiveBody}
                        </p>
                        <p className="mt-5 inline-block border border-border bg-cream px-3 py-1.5 text-xs text-ink-subtle">
                          {t.contact.mapConfigHint}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
