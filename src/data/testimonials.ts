export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  location: string;
  program: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Amelia Njoroge",
    role: "Community Health Nurse",
    quote:
      "The Humphries Foundation brought mobile clinics to areas where we had only dreams of reaching. Their team didn’t just fund services—they designed them with us, for our people.",
    location: "Kiambu County, Kenya",
    program: "Rural Health Accelerator",
  },
  {
    name: "Miguel Santos",
    role: "Foundation Scholar",
    quote:
      "My mentors stayed with me every semester, guiding me through internships and leadership projects. I’m now giving back as a coach to the next cohort of scholars.",
    location: "Austin, Texas",
    program: "FirstGen Scholars Network",
  },
  {
    name: "Priya Desai",
    role: "Social Enterprise Partner",
    quote:
      "We scaled our fair-trade cooperative to three new states thanks to the Foundation’s flexible capital and strategy team. Their partnership feels like family.",
    location: "Mumbai, India",
    program: "Inclusive Growth Lab",
  },
  {
    name: "Jordan Williams",
    role: "Parent & Volunteer Coach",
    quote:
      "The after-school program transformed our neighborhood. Kids have safe spaces, healthy meals, and a community that listens to them.",
    location: "Baton Rouge, Louisiana",
    program: "Neighborhood Futures Initiative",
  },
];
