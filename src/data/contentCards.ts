export type ContentCard = {
  title: string;
  description: string;
  tag: string;
  ctaLabel: string;
  ctaHref: string;
  tone: "uplift" | "impact" | "insight";
};

export const contentCards: ContentCard[] = [
  {
    title: "Neighborhood Futures Initiative",
    description:
      "Co-designed with parents, artists, and educators to create safe, vibrant spaces where young people lead.",
    tag: "Community",
    ctaLabel: "Explore the initiative",
    ctaHref: "#neighborhood-futures",
    tone: "uplift",
  },
  {
    title: "Rural Health Accelerator",
    description:
      "Mobile clinics, telemedicine cohorts, and locally-led health educators reimagining family care.",
    tag: "Health",
    ctaLabel: "See outcomes",
    ctaHref: "#rural-health",
    tone: "impact",
  },
  {
    title: "Inclusive Growth Lab",
    description:
      "Flexible capital and coaching for women and youth entrepreneurs scaling equitable business models.",
    tag: "Opportunity",
    ctaLabel: "Meet the fellows",
    ctaHref: "#inclusive-growth",
    tone: "insight",
  },
];
