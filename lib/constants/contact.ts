export const FOUNDATION_CONTACT = {
  name: "Kris Humphries Foundation",
  ein: "86-7281940",
  email: "hello@krishumphriesfoundation.org",
  phone: "612-555-2024",
  mailingAddress: {
    street: "1200 Court Vision Avenue",
    city: "Minneapolis",
    state: "MN",
    postalCode: "55401",
  },
  quickLinks: [
    { label: "Programs", href: "/programs" },
    { label: "Events", href: "/events" },
    { label: "Impact", href: "/impact" },
    { label: "Volunteer", href: "/volunteer" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Accessibility", href: "/accessibility" },
  ],
  socials: {
    instagram: "https://www.instagram.com/krishumphriesfoundation",
    facebook: "https://www.facebook.com/krishumphriesfoundation",
    youtube: "https://www.youtube.com/@krishumphriesfoundation",
    linkedin: "https://www.linkedin.com/company/krishumphriesfoundation",
    twitter: "https://twitter.com/KrisHumphries",
  },
};

export type FoundationSocialKey = keyof typeof FOUNDATION_CONTACT.socials;
