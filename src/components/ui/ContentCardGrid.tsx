import CTAButton from "./CTAButton";
import type { ContentCard } from "@/data";
import styles from "./ContentCardGrid.module.css";

type ContentCardGridProps = {
  cards: ContentCard[];
};

const toneColors: Record<ContentCard["tone"], string> = {
  uplift: "linear-gradient(140deg, rgba(91, 75, 255, 0.2), rgba(0, 198, 174, 0.3))",
  impact: "linear-gradient(140deg, rgba(255, 139, 148, 0.28), rgba(255, 179, 71, 0.22))",
  insight: "linear-gradient(140deg, rgba(20, 24, 59, 0.16), rgba(91, 75, 255, 0.18))",
};

const ContentCardGrid = ({ cards }: ContentCardGridProps) => {
  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <article key={card.title} className={styles.card}>
          <span className={styles.tag}>{card.tag}</span>
          <h3 className={styles.title}>{card.title}</h3>
          <p className={styles.description}>{card.description}</p>
          <div className={styles.footer}>
            <CTAButton label={card.ctaLabel} href={card.ctaHref} variant="ghost" />
            <span className={styles.tonalIndicator} style={{ background: toneColors[card.tone] }} />
          </div>
        </article>
      ))}
    </div>
  );
};

export default ContentCardGrid;
