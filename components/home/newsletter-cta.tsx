'use client';

import { FormEvent, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

import { ScrollReveal } from "./scroll-reveal";

type NewsletterCtaProps = {
  contactEmail: string;
};

type FormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export function NewsletterCta({ contactEmail }: NewsletterCtaProps) {
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<FormState>({ status: "idle", message: "" });
  const prefersReducedMotion = usePrefersReducedMotion();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormState({
        status: "error",
        message: "Please enter a valid email address to join our list.",
      });
      return;
    }

    setFormState({
      status: "success",
      message: "Thanks for joining! Check your inbox to confirm your subscription.",
    });
    setEmail("");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden rounded-[var(--radius-khf-xl)] bg-khf-midnight text-white"
    >
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-khf-sunrise/80 via-khf-midnight to-khf-azure/70 opacity-90" />
      <div className="relative grid gap-8 p-8 sm:grid-cols-[1.05fr_0.95fr] sm:p-12">
        <ScrollReveal as="div" className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">Stay connected</p>
          <h2 id="newsletter-heading" className="text-3xl font-semibold sm:text-4xl">
            Get foundation stories and volunteer ops in your inbox
          </h2>
          <p className="max-w-xl text-base text-white/80">
            Join our monthly huddle email for impact updates, early access to camp registration, and
            new ways to invest in young leaders.
          </p>
          <p className="text-sm text-white/70">
            Prefer a personal intro? Email us anytime at{" "}
            <a href={`mailto:${contactEmail}`} className="underline">
              {contactEmail}
            </a>
            .
          </p>
        </ScrollReveal>

        <ScrollReveal
          as="form"
          className="flex flex-col gap-4 rounded-3xl bg-white/10 p-6 shadow-[0_24px_50px_rgba(15,23,42,0.38)] backdrop-blur-lg"
          onSubmit={handleSubmit}
        >
          <label className="flex flex-col gap-2 text-sm" htmlFor="newsletter-email">
            <span className="font-semibold text-white">Email address</span>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              className="h-12 rounded-full border border-white/30 bg-white/90 px-5 text-base text-khf-midnight shadow-inner transition placeholder:text-khf-muted/60 focus:border-khf-azure focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className={cn(
              "inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-khf-midnight transition",
              prefersReducedMotion ? "" : "hover:-translate-y-0.5"
            )}
          >
            Subscribe
          </button>
          <p
            role="status"
            aria-live="polite"
            className={cn(
              "min-h-[1.5rem] text-sm",
              formState.status === "success" && "text-white/90",
              formState.status === "error" && "text-khf-coral"
            )}
          >
            {formState.message}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
