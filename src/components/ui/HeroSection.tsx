"use client";

import type { ComponentProps, ReactNode } from "react";
import Container from "@/components/layout/Container";
import CTAButton from "./CTAButton";
import StatCounter, { type StatCounterProps } from "./StatCounter";
import styles from "./HeroSection.module.css";

type CTAButtonProps = ComponentProps<typeof CTAButton>;

type HeroSectionProps = {
  badge?: ReactNode;
  title: ReactNode;
  description: ReactNode;
  highlight?: ReactNode;
  meta?: ReactNode;
  primaryAction?: CTAButtonProps;
  secondaryAction?: CTAButtonProps;
  stats?: StatCounterProps[];
  panelTitle?: ReactNode;
  panelSubtitle?: ReactNode;
};

const HeroSection = ({
  badge,
  title,
  description,
  highlight,
  meta,
  primaryAction,
  secondaryAction,
  stats,
  panelTitle = "Impact at a glance",
  panelSubtitle = "Real-time collaboration with community partners keeps every investment accountable.",
}: HeroSectionProps) => {
  const renderAction = (action: CTAButtonProps, defaultVariant: CTAButtonProps["variant"]) => {
    const { variant, ...rest } = action;
    return <CTAButton {...rest} variant={variant ?? defaultVariant} />;
  };

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.copy}>
            {badge && <span className={styles.badge}>{badge}</span>}
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.description}>{description}</p>
            {(primaryAction || secondaryAction) && (
              <div className={styles.actions}>
                {primaryAction && renderAction(primaryAction, "primary")}
                {secondaryAction && renderAction(secondaryAction, "outline")}
              </div>
            )}
            {(highlight || meta) && (
              <div className={styles.meta}>
                {highlight && <span className={styles.highlight}>{highlight}</span>}
                {meta}
              </div>
            )}
          </div>
          {stats && stats.length > 0 && (
            <div className={styles.panel}>
              <div className={styles.panelContent}>
                <div className={styles.panelHeading}>
                  <span className={styles.panelTitle}>{panelTitle}</span>
                  {panelSubtitle && <span className={styles.panelSubtitle}>{panelSubtitle}</span>}
                </div>
                <div className={styles.stats}>
                  {stats.map((stat) => (
                    <StatCounter key={stat.label} {...stat} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
