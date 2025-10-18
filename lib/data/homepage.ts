export const WHATSAPP_DONATION_URL =
  "https://wa.me/16125552024?text=I%20want%20to%20support%20the%20Kris%20Humphries%20Foundation";

export type QuickStat = {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
};

export type TestimonialSegment = "parents" | "students" | "coaches";

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  segment: TestimonialSegment;
};

export type Partner = {
  id: string;
  name: string;
  href: string;
  tagline: string;
};

export type PressFeature = {
  id: string;
  outlet: string;
  title: string;
  excerpt: string;
  href: string;
  published: string;
};

export const QUICK_STATS: QuickStat[] = [
  {
    id: "scholarships",
    label: "Camp scholarships awarded",
    value: 428,
    suffix: "+",
  },
  {
    id: "mentor-hours",
    label: "Mentor hours logged this year",
    value: 1875,
    suffix: "+",
  },
  {
    id: "cities",
    label: "Cities with active programming",
    value: 12,
  },
  {
    id: "alumni",
    label: "Program alumni in college",
    value: 63,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "parent-danielle",
    quote:
      "My son rediscovered his spark after camp week. The staff saw him as a leader and that confidence followed him back to school.",
    name: "Danielle R.",
    role: "Parent of an 8th grader",
    segment: "parents",
  },
  {
    id: "parent-miguel",
    quote:
      "Transportation, meals, mentors—everything was covered. As a single dad, I felt like we had a team lifting us up.",
    name: "Miguel H.",
    role: "Parent of a high school sophomore",
    segment: "parents",
  },
  {
    id: "student-lena",
    quote:
      "I learned how to run a pick-and-roll, sure, but also how to run a meeting. Now I'm leading a service project at my school.",
    name: "Lena W.",
    role: "10th grade participant",
    segment: "students",
  },
  {
    id: "student-tariq",
    quote:
      "Mentor Fridays helped me map a path to college. I actually believe the stories people say about my future now.",
    name: "Tariq L.",
    role: "Senior, Leadership Lab",
    segment: "students",
  },
  {
    id: "coach-bree",
    quote:
      "Kids show up to our clinics ready to learn and leave ready to lead. The curriculum blends joy with accountability in the best way.",
    name: "Coach Bree A.",
    role: "Volunteer skills coach",
    segment: "coaches",
  },
  {
    id: "coach-jamal",
    quote:
      "As an alum turned coach, I see firsthand how the foundation creates belonging. It's the program I wish every city had.",
    name: "Coach Jamal P.",
    role: "Alumni mentor",
    segment: "coaches",
  },
];

export const PARTNERS: Partner[] = [
  {
    id: "nike-rise",
    name: "Nike Rise",
    href: "https://www.nike.com",
    tagline: "Court refurbishments and gear scholarships",
  },
  {
    id: "target-center",
    name: "Target Center",
    href: "https://www.targetcenter.com",
    tagline: "Home base for flagship camps",
  },
  {
    id: "mayo-clinic",
    name: "Mayo Clinic Sports",
    href: "https://sportsmedicine.mayoclinic.org",
    tagline: "Holistic wellness screenings",
  },
  {
    id: "youthprise",
    name: "Youthprise",
    href: "https://youthprise.org",
    tagline: "Equity-driven youth grants",
  },
  {
    id: "northside-hoops",
    name: "Northside Hoops Collaborative",
    href: "https://www.northsidehoops.org",
    tagline: "Neighborhood league partners",
  },
  {
    id: "timberwolves",
    name: "Minnesota Timberwolves",
    href: "https://www.nba.com/timberwolves",
    tagline: "Pro mentorship and surprise visits",
  },
];

export const PRESS_FEATURES: PressFeature[] = [
  {
    id: "startribune-spotlight",
    outlet: "Star Tribune",
    title: "Kris Humphries Foundation turns basketball courts into community hubs",
    excerpt:
      "The Minneapolis native is investing in more than hoops—nutrition, mentorship, and college tours are redefining what's possible for local youth.",
    href: "https://www.startribune.com",
    published: "May 2025",
  },
  {
    id: "espn-feature",
    outlet: "ESPN Midwest",
    title: "Former NBA forward doubles down on youth leadership in the Twin Cities",
    excerpt:
      "With alumni returning as mentors, the foundation's ripple effect is showing up in classrooms and college acceptance letters across Minnesota.",
    href: "https://www.espn.com",
    published: "July 2025",
  },
  {
    id: "nbc-spotlight",
    outlet: "NBC Local 11",
    title: "Weekend camp connects pro athletes with kids for life lessons off the court",
    excerpt:
      "Watch how Kris Humphries and friends are delivering joy, accountability, and opportunity in North Minneapolis.",
    href: "https://www.nbc.com",
    published: "September 2025",
  },
];
