export type PartnerLogo = {
  name: string;
  href: string;
  focus: "health" | "education" | "climate" | "economic" | "policy";
  description: string;
};

export const partners: PartnerLogo[] = [
  {
    name: "BrightSteps Learning",
    href: "https://brightstepslearning.org",
    focus: "education",
    description: "Expanding literacy and STEM pathways for early learners across the Gulf Coast.",
  },
  {
    name: "Blue River Clinics",
    href: "https://blueriverclinics.org",
    focus: "health",
    description: "Delivering mobile preventative care and chronic disease management in rural communities.",
  },
  {
    name: "Renew Horizons",
    href: "https://renewhorizons.org",
    focus: "climate",
    description: "Training youth climate fellows to deploy clean-water and agroforestry solutions.",
  },
  {
    name: "Civic Roots Collaborative",
    href: "https://civicroots.org",
    focus: "policy",
    description: "Building civic leadership cohorts that elevate community-driven policy proposals.",
  },
  {
    name: "HarborLight Foundation",
    href: "https://harborlightfoundation.org",
    focus: "economic",
    description: "Creating capital pathways for women-led cooperatives and entrepreneurs.",
  },
  {
    name: "NorthBridge University",
    href: "https://northbridge.edu",
    focus: "education",
    description: "Research partner evaluating multi-state outcomes across Humphries Foundation programs.",
  },
];
