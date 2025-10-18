import Image from "next/image";
import Link from "next/link";

import { ScrollReveal } from "./scroll-reveal";
import { WHATSAPP_DONATION_URL } from "@/lib/data/homepage";
import { cn } from "@/lib/utils/cn";

const HERO_CTAS = [
  {
    id: "register",
    href: "/register",
    label: "Register for camps",
    description: "Secure a spot at upcoming clinics and leadership labs.",
    variant: "primary",
  },
  {
    id: "programs",
    href: "/programs",
    label: "Explore programs",
    description: "See year-round mentoring, wellness, and service tracks.",
    variant: "secondary",
  },
  {
    id: "donate-whatsapp",
    href: WHATSAPP_DONATION_URL,
    label: "Donate on WhatsApp",
    description: "Message our team to set up a one-time or monthly gift.",
    variant: "outline",
  },
] as const;

const CTA_STYLES: Record<(typeof HERO_CTAS)[number]["variant"], string> = {
  primary: "btn-primary w-full justify-between",
  secondary:
    "inline-flex w-full items-center justify-between gap-3 rounded-full bg-white/95 px-5 py-3 text-sm font-semibold text-khf-midnight shadow-[0_16px_40px_rgba(15,23,42,0.12)] transition hover:-translate-y-0.5",
  outline:
    "inline-flex w-full items-center justify-between gap-3 rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:-translate-y-0.5",
};

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden rounded-[var(--radius-khf-xl)] bg-khf-midnight text-white shadow-khf-soft"
    >
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/assets/hero/hero-abstract.svg"
          alt=""
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-khf-midnight via-khf-midnight/70 to-khf-azure/60" />
      </div>

      <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <ScrollReveal as="div" className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-white/70">
              Kris Humphries Foundation
            </p>
            <h1 id="hero-heading" className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Fueling joyful play and bold futures for every kid who loves the game
            </h1>
            <p className="max-w-2xl text-base text-white/80 sm:text-lg">
              We activate courts, classrooms, and communities with programming that blends basketball,
              wellness, and real-world mentorship. Youth leave with confidence, college and career plans,
              and a crew that believes in them.
            </p>
          </ScrollReveal>

          <ScrollReveal as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" threshold={0.1}>
            {HERO_CTAS.map((cta, index) => (
              <li key={cta.id}>
                <ScrollReveal delay={index * 60}>
                  {cta.variant === "outline" ? (
                    <a
                      href={cta.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        CTA_STYLES[cta.variant],
                        "group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/90"
                      )}
                    >
                      <span className="text-left text-sm font-semibold">{cta.label}</span>
                      <svg
                        aria-hidden
                        className="h-4 w-4 transition group-hover:translate-x-1"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="m9 6 6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  ) : (
                    <Link
                      href={cta.href}
                      className={cn(
                        CTA_STYLES[cta.variant],
                        "group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/90"
                      )}
                    >
                      <span className="text-left text-sm font-semibold">{cta.label}</span>
                      <svg
                        aria-hidden
                        className="h-4 w-4 transition group-hover:translate-x-1"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="m9 6 6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  )}
                  <p className="mt-2 text-xs text-white/70">{cta.description}</p>
                </ScrollReveal>
              </li>
            ))}
          </ScrollReveal>

          <ScrollReveal as="div" className="flex flex-col gap-4 rounded-3xl bg-white/10 p-6 text-sm text-white/80 backdrop-blur">
            <p className="font-semibold text-white">This season's highlight</p>
            <p>
              Our Leadership Lab seniors are piloting a financial literacy series with coaches, alumni,
              and local entrepreneurs. The playbook includes campus visits, resume labs, and first-job
              coaching so every grad launches with momentum.
            </p>
            <Link href="/impact" className="inline-flex items-center gap-2 text-sm font-semibold text-khf-azure">
              See impact stories
              <svg
                aria-hidden
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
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
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <ScrollReveal
            as="div"
            className="relative w-full max-w-md overflow-hidden rounded-[var(--radius-khf-xl)] border border-white/15 bg-white/10 shadow-[0_30px_60px_rgba(15,23,42,0.45)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-khf-sunrise/40 via-transparent to-khf-azure/40" aria-hidden />
            <div className="relative aspect-[4/5]">
              <Image
                src="/assets/hero/hero-abstract.svg"
                alt="Youth athletes celebrating on the court"
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="relative space-y-3 border-t border-white/15 bg-khf-midnight/80 p-6 text-left text-white/80">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Program spotlight</p>
              <p className="text-lg font-semibold text-white">Varsity Futures Camp</p>
              <p className="text-sm">
                120 students from 8 cities, 36 alumni mentors, and 15 college recruiters gathered for a
                weekend of competition and career discovery.
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-white/60">
                <span className="rounded-full bg-white/10 px-3 py-1">Skill labs</span>
                <span className="rounded-full bg-white/10 px-3 py-1">College Q&amp;As</span>
                <span className="rounded-full bg-white/10 px-3 py-1">Nutrition stations</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
