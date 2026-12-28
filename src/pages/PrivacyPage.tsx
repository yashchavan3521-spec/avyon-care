import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { useLanguage } from '../i18n/LanguageContext';

export function PrivacyPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.privacy.eyebrow}
        heading={t.privacy.heading}
        lead={t.privacy.lead}
      />

      <section className="py-14 sm:py-20 bg-cream">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="space-y-10 divide-y divide-border">
            {t.privacy.sections.map((section, idx) => (
              <Reveal key={section.title} delayMs={idx * 50}>
                <article className={idx === 0 ? '' : 'pt-10'}>
                  <h2 className="font-display text-2xl text-ink">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                    {section.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
