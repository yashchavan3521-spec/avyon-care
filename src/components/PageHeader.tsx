interface PageHeaderProps {
  eyebrow: string;
  heading: string;
  lead: string;
}

export function PageHeader({ eyebrow, heading, lead }: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-10 sm:pt-16 sm:pb-14">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-accent-text">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-[34px] sm:text-[44px] lg:text-[48px] leading-[1.12] text-ink text-balance">
          {heading}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] sm:text-[17px] leading-relaxed text-ink-muted">
          {lead}
        </p>
      </div>
    </section>
  );
}
