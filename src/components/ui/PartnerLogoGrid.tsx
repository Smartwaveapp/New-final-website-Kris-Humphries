import Link from "next/link";
import type { PartnerLogo } from "@/data";
import styles from "./PartnerLogoGrid.module.css";

type PartnerLogoGridProps = {
  partners: PartnerLogo[];
};

const focusTokens: Record<PartnerLogo["focus"], { background: string; color: string }> = {
  health: {
    background: "rgba(91, 75, 255, 0.12)",
    color: "var(--primary)",
  },
  education: {
    background: "rgba(0, 198, 174, 0.16)",
    color: "var(--accent)",
  },
  climate: {
    background: "rgba(255, 139, 148, 0.16)",
    color: "#d14c65",
  },
  economic: {
    background: "rgba(255, 179, 71, 0.18)",
    color: "#c26600",
  },
  policy: {
    background: "rgba(20, 24, 59, 0.12)",
    color: "var(--surface-strong)",
  },
};

const PartnerLogoGrid = ({ partners }: PartnerLogoGridProps) => {
  return (
    <div className={styles.grid}>
      {partners.map((partner) => {
        const focusStyle = focusTokens[partner.focus];

        return (
          <article key={partner.name} className={styles.card}>
            <Link href={partner.href} target="_blank" rel="noopener noreferrer">
              <span className={styles.name}>{partner.name}</span>
            </Link>
            <p className={styles.description}>{partner.description}</p>
            <span className={styles.focus} style={focusStyle}>
              {partner.focus}
            </span>
          </article>
        );
      })}
    </div>
  );
};

export default PartnerLogoGrid;
