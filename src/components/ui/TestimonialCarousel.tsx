"use client";

import { useCallback, useEffect, useState } from "react";
import type { Testimonial } from "@/data";
import styles from "./TestimonialCarousel.module.css";

type TestimonialCarouselProps = {
  testimonials: Testimonial[];
  autoAdvance?: boolean;
  interval?: number;
};

const TestimonialCarousel = ({
  testimonials,
  autoAdvance = true,
  interval = 6000,
}: TestimonialCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = testimonials.length;

  const next = useCallback(() => {
    if (total <= 1) {
      return;
    }

    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    if (total <= 1) {
      return;
    }

    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!autoAdvance || total <= 1) {
      return undefined;
    }

    const handle = window.setInterval(next, interval);

    return () => window.clearInterval(handle);
  }, [autoAdvance, interval, next, total]);

  if (total === 0) {
    return null;
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <span className={styles.headingSubtitle}>Community voices</span>
          <span className={styles.headingTitle}>Stories from partners and families</span>
        </div>
        {total > 1 && (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.button}
              onClick={prev}
              aria-label="Previous testimonial"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              className={styles.button}
              onClick={next}
              aria-label="Next testimonial"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        )}
      </div>

      <div className={styles.track}>
        {testimonials.map((testimonial, index) => {
          const isActive = index === activeIndex;

          return (
            <article
              key={`${testimonial.name}-${testimonial.location}`}
              className={[styles.card, isActive ? styles.cardActive : ""].filter(Boolean).join(" ")}
              aria-hidden={!isActive}
            >
              <p className={styles.quote}>&ldquo;{testimonial.quote}&rdquo;</p>
              <div className={styles.meta}>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
                <span>
                  {testimonial.location} &middot; {testimonial.program}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {total > 1 && (
        <div className={styles.dots}>
          {testimonials.map((testimonial, index) => (
            <span
              key={`${testimonial.program}-${index}`}
              className={[styles.dot, index === activeIndex ? styles.dotActive : ""].filter(Boolean).join(" ")}
              role="presentation"
            />
          ))}
        </div>
      )}
    </div>
  );
};

type ArrowIconProps = {
  direction: "left" | "right";
};

const ArrowIcon = ({ direction }: ArrowIconProps) => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden fill="none">
    {direction === "left" ? (
      <path
        d="M11.5 4.5L7 9l4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <path
        d="M6.5 4.5L11 9l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

export default TestimonialCarousel;
