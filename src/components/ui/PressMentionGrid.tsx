import Link from "next/link";
import type { PressMention } from "@/data";
import styles from "./PressMentionGrid.module.css";

type PressMentionGridProps = {
  mentions: PressMention[];
};

const PressMentionGrid = ({ mentions }: PressMentionGridProps) => {
  return (
    <div className={styles.grid}>
      {mentions.map((mention) => (
        <article key={mention.headline} className={styles.card}>
          <span className={styles.outlet}>{mention.outlet}</span>
          <h3 className={styles.headline}>{mention.headline}</h3>
          <p className={styles.excerpt}>{mention.excerpt}</p>
          <div className={styles.meta}>
            <span>{mention.publishedAt}</span>
            <Link className={styles.cta} href={mention.url} target="_blank" rel="noopener noreferrer">
              Read more
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
};

export default PressMentionGrid;
