'use client';

import type { CSSProperties, ElementType, ReactNode, Ref } from "react";

import { useInView } from "@/lib/hooks/use-in-view";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils/cn";

type ScrollRevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number | number[];
};

export function ScrollReveal({
  as: Component = "div",
  children,
  className,
  delay = 0,
  threshold,
  style,
  ...rest
}: ScrollRevealProps & { style?: CSSProperties } & Record<string, unknown>) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, isIntersecting } = useInView<HTMLElement>({
    threshold: threshold ?? 0.3,
    once: true,
  });

  const visible = prefersReducedMotion || isIntersecting;
  const computedStyle = visible
    ? { ...(style ?? {}), transitionDelay: `${delay}ms` }
    : style;

  return (
    <Component
      {...rest}
      ref={ref as Ref<HTMLElement>}
      className={cn(
        "transform-gpu motion-reduce:transform-none motion-reduce:transition-none opacity-0 translate-y-6 transition-all duration-700 ease-out",
        visible && "opacity-100 translate-y-0",
        className
      )}
      style={computedStyle}
    >
      {children}
    </Component>
  );
}
