"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./StatCounter.module.css";

export type StatCounterProps = {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  description?: string;
  duration?: number;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const StatCounter = ({
  value,
  label,
  suffix,
  prefix,
  description,
  duration = 1800,
}: StatCounterProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const frameRef = useRef<number>();
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || duration === 0) {
      setDisplayValue(value);
      return undefined;
    }

    const animate = (timestamp: number) => {
      if (startRef.current === null) {
        startRef.current = timestamp;
      }

      const delta = timestamp - startRef.current;
      const progress = Math.min(delta / duration, 1);
      const eased = easeOutCubic(progress);
      const currentValue = value * eased;
      setDisplayValue(currentValue);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      startRef.current = null;
    };
  }, [duration, value]);

  const formattedValue = useMemo(() => {
    const hasFraction = Math.abs(value) < 1 || value % 1 !== 0;
    const formatter = new Intl.NumberFormat("en-US", {
      maximumFractionDigits: hasFraction ? 1 : 0,
    });
    return formatter.format(displayValue);
  }, [displayValue, value]);

  const prefixText = prefix ?? "";
  const suffixText = suffix ?? "";

  return (
    <div className={styles.stat}>
      <div className={styles.value}>
        <span>
          {prefixText}
          {formattedValue}
          {suffixText}
        </span>
      </div>
      <div className={styles.label}>{label}</div>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
};

export default StatCounter;
