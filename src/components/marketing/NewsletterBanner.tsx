"use client";

import CTAButton from "@/components/ui/CTAButton";
import styles from "./NewsletterBanner.module.css";

type NewsletterBannerProps = {
  onRequestOpen: () => void;
  onDismiss?: () => void;
};

const NewsletterBanner = ({ onRequestOpen, onDismiss }: NewsletterBannerProps) => {
  return (
    <aside className={styles.banner} aria-live="polite">
      <div className={styles.content}>
        <span className={styles.title}>Stay close to the work</span>
        <span className={styles.subtitle}>
          Get monthly field notes, grant opportunities, and first looks at co-designed programs.
        </span>
      </div>
      <div className={styles.controls}>
        <CTAButton
          label="Join the newsletter"
          onClick={onRequestOpen}
          variant="ghost"
          className={styles.bannerButton}
        />
        <button type="button" className={styles.dismiss} onClick={onDismiss}>
          Dismiss
        </button>
      </div>
    </aside>
  );
};

export default NewsletterBanner;
