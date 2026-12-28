import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarClock, Clock, MapPin, Phone } from 'lucide-react';
import { RegulatoryReference } from '../components/RegulatoryReference';
import { Reveal } from '../components/Reveal';
import { clinicConfig } from '../data/clinicConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface HomePageProps {
  onNotify: (message: string) => void;
}

export function HomePage({ onNotify }: HomePageProps) {
  const { t } = useLanguage();

  const quickStrip = [
    {
      icon: Clock,
      label: t.home.stripTimings,
      value: clinicConfig.workingHours ?? t.placeholders.workingHours,
      sub: clinicConfig.workingDays ?? t.placeholders.workingDays,
    },
    {
      icon: MapPin,
      label: t.home.stripLocation,
      value: clinicConfig.address ?? t.placeholders.clinicAddress,
      sub: clinicConfig.cityState ?? t.placeholders.cityState,
    },
    {
      icon: Phone,
      label: t.home.stripContact,
      value: clinicConfig.phone ?? t.placeholders.contactNumber,
      sub: clinicConfig.email ?? t.placeholders.emailAddress,
    },
    {
      icon: CalendarClock,
      label: t.home.stripAppointments,
      value: clinicConfig.appointmentNote ?? t.placeholders.appointmentNote,
      sub: t.home.panelFooter,
    },
  ];

  const directoryCards = [
    {
      to: '/about',
      num: '01',
      title: t.home.cardAboutTitle,
      desc: t.home.cardAboutDesc,
    },
    {
      to: '/doctors',
      num: '02',
      title: t.home.cardDoctorsTitle,
      desc: t.home.cardDoctorsDesc,
    },
    {
      to: '/services',
      num: '03',
      title: t.home.cardServicesTitle,
      desc: t.home.cardServicesDesc,
    },
    {
      to: '/pricing',
      num: '04',
      title: t.home.cardPricingTitle,
      desc: t.home.cardPricingDesc,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative border-b border-border bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-accent-text">
                {t.home.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-[38px] sm:text-[50px] lg:text-[56px] leading-[1.09] text-ink text-balance">
                {t.home.heading}
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-[18px] leading-relaxed text-ink-muted">
                {t.home.subheading}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <Link
                  to="/about"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-accent px-6 text-sm font-medium text-surface transition-colors duration-200 hover:bg-accent-hover"
                >
                  {t.home.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-ink bg-transparent px-6 text-sm font-medium text-ink transition-colors duration-200 hover:bg-ink hover:text-cream"
                >
                  {t.home.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Typographic Composition (Pure CSS — zero images) */}
            <div className="lg:col-span-5">
              <div className="relative border border-border-strong bg-surface p-6 sm:p-7">
                {/* Architectural top accent rule */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-ink" aria-hidden="true" />

                <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                  <p className="text-[10.5px] font-medium tracking-[0.14em] uppercase text-ink-subtle">
                    {t.home.panelEyebrow}
                  </p>
                  <span
                    className="h-2 w-2 bg-accent shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="mt-5 font-display text-2xl sm:text-[26px] text-ink leading-tight">
                  {clinicConfig.clinicName ?? t.home.panelTitle}
                </h2>

                <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-ink-subtle shrink-0">{t.home.panelRowClinic}</dt>
                    <dd className="text-right font-medium text-ink tabular-nums">
                      {clinicConfig.clinicName ?? t.placeholders.clinicName}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-ink-subtle shrink-0">{t.home.panelRowLead}</dt>
                    <dd className="text-right font-medium text-ink">
                      {t.placeholders.doctorName}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-ink-subtle shrink-0">{t.home.panelRowRegistration}</dt>
                    <dd className="text-right font-medium text-ink tabular-nums">
                      {clinicConfig.registrationId ?? t.placeholders.registrationId}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-ink-subtle shrink-0">{t.home.panelRowFee}</dt>
                    <dd className="text-right font-medium text-accent-text tabular-nums">
                      ₹{t.placeholders.consultationFee}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-ink-subtle shrink-0">{t.home.panelRowLanguage}</dt>
                    <dd className="text-right text-ink-muted">
                      {t.home.panelLanguageValue}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                  <p className="text-[11px] text-ink-subtle leading-snug">
                    {t.home.panelFooter}
                  </p>
                  <Link
                    to="/pricing"
                    className="shrink-0 text-xs font-medium text-ink underline underline-offset-4 decoration-border-strong hover:text-accent-text hover:decoration-accent"
                  >
                    {t.nav.pricing} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Information Strip */}
      <section aria-label="Clinic quick information" className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px sm:bg-border">
            {quickStrip.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="bg-surface py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                  <div className="flex items-center gap-2 text-ink-subtle">
                    <Icon className="h-4 w-4 text-accent-text shrink-0" aria-hidden="true" strokeWidth={1.6} />
                    <p className="text-[11px] font-medium tracking-[0.12em] uppercase">
                      {item.label}
                    </p>
                  </div>
                  <p className="mt-2.5 text-[15px] font-medium text-ink tabular-nums leading-snug">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-ink-subtle leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Concise Clinic Introduction & Key Sections */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-accent-text">
                  {t.home.introEyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl text-ink leading-[1.14] text-balance">
                  {t.home.introHeading}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] sm:text-base leading-relaxed text-ink-muted">
                  {t.home.introBody}
                </p>
                <Link
                  to="/about"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 decoration-border-strong transition-colors hover:text-accent-text hover:decoration-accent"
                >
                  {t.home.introLink}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {directoryCards.map((card, index) => (
              <Reveal key={card.to} delayMs={index * 50}>
                <Link
                  to={card.to}
                  className="group flex h-full flex-col justify-between bg-surface p-6 transition-colors duration-200 hover:bg-beige/45"
                >
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.14em] text-ink-subtle tabular-nums">
                      {card.num}
                    </p>
                    <h3 className="mt-4 font-display text-2xl text-ink group-hover:text-accent-text transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-end text-ink-subtle group-hover:text-accent-text transition-colors">
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Regulatory Reference Section */}
      <RegulatoryReference onNotify={onNotify} compact />

      {/* Understated Ink Black Closing Band */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#e49674]">
                  {t.home.closingEyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl text-cream leading-[1.14]">
                  {t.home.closingHeading}
                </h2>
                <p className="mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-ink-muted-dark">
                  {t.home.closingBody}
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
                <Link
                  to="/pricing"
                  className="inline-flex min-h-[48px] items-center justify-center bg-accent px-6 text-sm font-medium text-surface transition-colors hover:bg-accent-hover"
                >
                  {t.home.closingPrimary}
                </Link>
                <Link
                  to="/patient-rights"
                  className="inline-flex min-h-[48px] items-center justify-center border border-ink-muted-dark/50 px-6 text-sm font-medium text-cream transition-colors hover:border-cream hover:bg-cream/10"
                >
                  {t.home.closingSecondary}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
