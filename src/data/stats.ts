export type StatHighlight = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  description?: string;
  duration?: number;
};

export const stats: StatHighlight[] = [
  {
    label: "Families receiving direct support",
    value: 42000,
    suffix: "+",
    description: "across food security, housing, and financial resilience programs",
  },
  {
    label: "Scholarship completion rate",
    value: 96,
    suffix: "%",
    description: "of Humphries Foundation scholars graduate within four years",
    duration: 2200,
  },
  {
    label: "Clinical outreach events each year",
    value: 185,
    suffix: "+",
    description: "bringing mobile health and preventative care into rural communities",
    duration: 2000,
  },
  {
    label: "Community volunteers mobilized",
    value: 7800,
    suffix: "+",
    description: "with mentorship, professional coaching, and local leadership opportunities",
    duration: 2100,
  },
];
