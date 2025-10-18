import Link from "next/link";

import { ScrollReveal } from "./scroll-reveal";

type PressFeature = {
  id: string;
  outlet: string;
  title: string;
  excerpt: string;
  href: string;
  published: string;
};

type PressSectionProps = {
  features: PressFeature[];
};

export function PressSection({ features }: PressSectionProps) {
  return (
    <section
      aria-labelledby="press-heading"
      className="rounded-[var(--radius-khf-xl)] bg-gradient-to-br from-white via-khf-cloud/70 to-white p-8 shadow-khf-soft ring-1 ring-white/60 sm:p-12"
    >
      <div className="flex flex-col gap-6">
        <ScrollReveal as="div" className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-khf-muted/70">
            Media coverage
          </p>
          <h2 id="press-heading" className="text-3xl font-semibold text-khf-midnight sm:text-4xl">
            In the press and on the airwaves
          </h2>
          <p className="mx-auto max-w-2xl text-base text-khf-muted/90 sm:text-lg">
            Local and national outlets are highlighting the ways the foundation cultivates belonging and
            opportunity through sport.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {features.map((feature, index) => (
            <ScrollReveal
              key={feature.id}
              as="article"
              delay={index * 80}
              className="flex h-full flex-col gap-4 rounded-3xl border border-khf-azure/30 bg-white/95 p-6 text-left shadow-[0_18px_48px_rgba(15,23,42,0.12)]"
            >
              <div className="text-xs uppercase tracking-[0.3em] text-khf-muted/70">
                {feature.published} · {feature.outlet}
              </div>
              <h3 className="text-xl font-semibold text-khf-midnight">{feature.title}</h3>
              <p className="flex-1 text-sm text-khf-muted/90">{feature.excerpt}</p>
              <Link
                href={feature.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-semibold text-khf-sunrise"
              >
                Read full story
                <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M7 17 17 7m0 0H7m10 0v10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
