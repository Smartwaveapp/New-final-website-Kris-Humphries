export type PressMention = {
  outlet: string;
  headline: string;
  url: string;
  excerpt: string;
  publishedAt: string;
};

export const pressMentions: PressMention[] = [
  {
    outlet: "Global Philanthropy Review",
    headline: "Humphries Foundation launches rural health accelerator across East Africa",
    url: "https://example.com/global-philanthropy-review",
    excerpt:
      "A bold coalition of local partners is rethinking how mobile health can reach families in under-resourced regions.",
    publishedAt: "May 2024",
  },
  {
    outlet: "Civic Impact Journal",
    headline: "How community-led design is rewriting equitable education",
    url: "https://example.com/civic-impact-journal",
    excerpt:
      "The Humphries Foundation invests in parent-led councils to transform classrooms with culturally-responsive curricula.",
    publishedAt: "February 2024",
  },
  {
    outlet: "Future Cities Weekly",
    headline: "Neighborhood innovation hubs deliver climate resilience and economic mobility",
    url: "https://example.com/future-cities-weekly",
    excerpt:
      "Residents in Baton Rouge share how co-created hubs are launching zero-waste kitchens and small business incubators.",
    publishedAt: "October 2023",
  },
  {
    outlet: "HealthSpan Daily",
    headline: "Data-driven philanthropy narrows maternal health gaps",
    url: "https://example.com/healthspan-daily",
    excerpt:
      "The Foundation’s maternal health investments deliver 42% faster access to lifesaving prenatal care in five states.",
    publishedAt: "July 2023",
  },
];
