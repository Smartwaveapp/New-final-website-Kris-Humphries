import { ScrollReveal } from "./scroll-reveal";

type Partner = {
  id: string;
  name: string;
  href: string;
  tagline: string;
};

type PartnersSectionProps = {
  partners: Partner[];
};

export function PartnersSection({ partners }: PartnersSectionProps) {
  return (
    <section
      aria-labelledby="partners-heading"
      className="rounded-[var(--radius-khf-xl)] bg-white/90 p-8 shadow-khf-soft ring-1 ring-white/60 sm:p-12"
    >
      <div className="flex flex-col gap-6 text-center">
        <ScrollReveal as="div" className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-khf-muted/70">
            Community partners
          </p>
          <h2 id="partners-heading" className="text-3xl font-semibold text-khf-midnight sm:text-4xl">
            Powered by organizations who champion access
          </h2>
          <p className="mx-auto max-w-2xl text-base text-khf-muted/90 sm:text-lg">
            From court renovations to nutrition programs, these partners help us bring bold dreams to
            young leaders year-round.
          </p>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner, index) => (
            <ScrollReveal
              key={partner.id}
              as="a"
              href={partner.href}
              target="_blank"
              rel="noreferrer noopener"
              delay={index * 50}
              className="flex flex-col items-center gap-2 rounded-3xl border border-khf-cloud/80 bg-khf-cloud/60 px-6 py-8 text-center transition hover:border-khf-azure hover:bg-white"
            >
              <span className="text-lg font-semibold text-khf-midnight">{partner.name}</span>
              <span className="text-sm text-khf-muted/80">{partner.tagline}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
