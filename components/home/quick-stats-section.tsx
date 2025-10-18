'use client';

import { useEffect, useMemo, useState } from "react";

import type { QuickStat } from "@/lib/data/homepage";
import { useInView } from "@/lib/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

import { ScrollReveal } from "./scroll-reveal";

type QuickStatsSectionProps = {
  stats: QuickStat[];
};

const numberFormatterCache = new Map<number, Intl.NumberFormat>();

function formatNumber(value: number, decimals = 0) {
  if (!numberFormatterCache.has(decimals)) {
    numberFormatterCache.set(
      decimals,
      new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    );
  }

  return numberFormatterCache.get(decimals)!.format(value);
}

function AnimatedNumber({
  value,
  prefix,
  suffix,
  shouldAnimate,
  duration = 1800,
  decimals = 0,
}: QuickStat & { shouldAnimate: boolean }) {
  const [displayValue, setDisplayValue] = useState(() => (shouldAnimate ? 0 : value));
  const decimalFactor = useMemo(() => Math.pow(10, decimals), [decimals]);

  useEffect(() => {
    if (!shouldAnimate) {
      setDisplayValue(value);
      return;
    }

    let animationFrame: number;
    let startTime: number | null = null;
    const target = Math.round(value * decimalFactor);

    setDisplayValue(0);

    const tick = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const currentValue = Math.round(target * progress) / decimalFactor;
      setDisplayValue(currentValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    animationFrame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animationFrame);
  }, [decimalFactor, duration, shouldAnimate, value]);

  const formatted = formatNumber(displayValue, decimals);

  return (
    <span className="inline-flex items-baseline gap-0.5 text-4xl font-semibold text-khf-midnight">
      {prefix ? <span className="text-2xl text-khf-muted/70">{prefix}</span> : null}
      <span aria-live="polite" aria-atomic>
        {formatted}
      </span>
      {suffix ? <span className="text-2xl text-khf-sunrise">{suffix}</span> : null}
    </span>
  );
}

export function QuickStatsSection({ stats }: QuickStatsSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, isIntersecting } = useInView<HTMLDivElement>({ threshold: 0.4, once: true });
  const shouldAnimate = !prefersReducedMotion && isIntersecting;

  return (
    <section
      ref={ref}
      aria-labelledby="quick-stats-heading"
      className="relative overflow-hidden rounded-[var(--radius-khf-xl)] bg-white/80 p-8 shadow-khf-soft ring-1 ring-white/60 sm:p-12"
    >
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-white via-khf-cloud/70 to-khf-azure/10" />
      <div className="relative flex flex-col gap-8">
        <ScrollReveal as="div" className="flex flex-col gap-3 text-center">
          <h2 id="quick-stats-heading" className="text-3xl font-semibold text-khf-midnight sm:text-4xl">
            Quick impact stats
          </h2>
          <p className="text-base text-khf-muted/90 sm:text-lg">
            Every number represents a young person gaining confidence, community, and opportunity through
            the foundation.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <ScrollReveal
              key={stat.id}
              as="article"
              delay={index * 70}
              className="flex flex-col items-center gap-4 rounded-3xl bg-white/95 p-6 text-center shadow-[0_18px_45px_rgba(15,23,42,0.14)] ring-1 ring-white/60"
            >
              <AnimatedNumber {...stat} shouldAnimate={shouldAnimate} />
              <p className="text-sm font-medium text-khf-muted/90">{stat.label}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
