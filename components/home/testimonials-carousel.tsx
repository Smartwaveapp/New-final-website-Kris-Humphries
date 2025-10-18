'use client';

import { useEffect, useMemo, useState } from "react";

import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

import { ScrollReveal } from "./scroll-reveal";

type TestimonialSegment = "parents" | "students" | "coaches";

type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  segment: TestimonialSegment;
};

type TestimonialsCarouselProps = {
  testimonials: Testimonial[];
};

const SEGMENT_LABELS: Record<TestimonialSegment, string> = {
  parents: "Parents",
  students: "Kids",
  coaches: "Coaches",
};

export function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [activeSegment, setActiveSegment] = useState<TestimonialSegment>("parents");
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const segmentTestimonials = useMemo(
    () => testimonials.filter((testimonial) => testimonial.segment === activeSegment),
    [activeSegment, testimonials]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [activeSegment]);

  useEffect(() => {
    if (prefersReducedMotion || segmentTestimonials.length <= 1) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % segmentTestimonials.length);
    }, 8000);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, segmentTestimonials.length]);

  if (segmentTestimonials.length === 0) {
    return null;
  }

  const activeTestimonial = segmentTestimonials[activeIndex];
  const testimonialId = `testimonial-${activeTestimonial.id}`;

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden rounded-[var(--radius-khf-xl)] bg-khf-midnight text-white"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_top,var(--color-khf-sunrise)_0%,transparent_55%)] opacity-80" />
      <div className="relative flex flex-col gap-8 p-8 sm:p-12">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <ScrollReveal as="div" className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">
              Voices from the foundation
            </p>
            <h2 id="testimonials-heading" className="text-3xl font-semibold sm:text-4xl">
              Joyful wins from parents, kids, and coaches
            </h2>
            <p className="text-base text-white/80">
              The Kris Humphries Foundation community shows up for each other. Hear how programs are
              opening doors on and off the court.
            </p>
          </ScrollReveal>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(SEGMENT_LABELS) as TestimonialSegment[]).map((segment) => {
              const isActive = segment === activeSegment;
              return (
                <button
                  key={segment}
                  type="button"
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold transition",
                    isActive
                      ? "bg-white text-khf-midnight shadow-[0_10px_30px_rgba(248,237,237,0.28)]"
                      : "bg-white/10 text-white/70 hover:bg-white/20"
                  )}
                  onClick={() => setActiveSegment(segment)}
                  aria-pressed={isActive}
                  aria-controls={testimonialId}
                >
                  {SEGMENT_LABELS[segment]}
                </button>
              );
            })}
          </div>
        </header>

        <div
          className="relative"
          role="region"
          aria-live="polite"
          aria-roledescription="carousel"
          aria-label="Testimonials carousel"
        >
          <ScrollReveal
            key={activeTestimonial.id}
            as="article"
            id={testimonialId}
            className="flex flex-col gap-5 rounded-3xl bg-white/10 p-8 shadow-[0_22px_50px_rgba(15,23,42,0.45)] backdrop-blur-lg"
          >
            <blockquote className="text-lg leading-relaxed text-white/90 sm:text-xl">
              “{activeTestimonial.quote}”
            </blockquote>
            <div className="flex items-center justify-between gap-4 text-sm text-white/80">
              <div>
                <p className="font-semibold text-white">{activeTestimonial.name}</p>
                <p>{activeTestimonial.role}</p>
              </div>
              <div className="flex items-center gap-1 text-xs uppercase tracking-[0.3em] text-white/60">
                <span>{activeIndex + 1}</span>
                <span className="text-white/40">/</span>
                <span>{segmentTestimonials.length}</span>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                onClick={() =>
                  setActiveIndex((index) =>
                    index === 0 ? segmentTestimonials.length - 1 : index - 1
                  )
                }
                aria-label="Show previous testimonial"
              >
                <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="m14 6-6 6 6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-khf-midnight transition hover:-translate-y-0.5"
                onClick={() => setActiveIndex((index) => (index + 1) % segmentTestimonials.length)}
                aria-label="Show next testimonial"
              >
                <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="m10 6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
