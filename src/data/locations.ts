export type ProgramState = {
  name: string;
  abbreviation?: string;
  cities: string[];
  focusAreas: string[];
};

export type ProgramLocation = {
  country: string;
  regionalLead: string;
  states: ProgramState[];
};

export const locations: ProgramLocation[] = [
  {
    country: "United States",
    regionalLead: "Alexis Monroe",
    states: [
      {
        name: "Louisiana",
        abbreviation: "LA",
        cities: ["Baton Rouge", "New Orleans", "Shreveport"],
        focusAreas: ["Youth leadership", "Food security", "Neighborhood revitalization"],
      },
      {
        name: "Texas",
        abbreviation: "TX",
        cities: ["Austin", "Houston", "El Paso"],
        focusAreas: ["First-generation scholars", "STEM mentorship", "Mental health services"],
      },
      {
        name: "Georgia",
        abbreviation: "GA",
        cities: ["Atlanta", "Savannah"],
        focusAreas: ["Small business incubators", "Maternal health", "Climate resilience"],
      },
      {
        name: "Illinois",
        abbreviation: "IL",
        cities: ["Chicago"],
        focusAreas: ["Violence interruption", "Career apprenticeships"],
      },
    ],
  },
  {
    country: "Kenya",
    regionalLead: "Samuel Kigen",
    states: [
      {
        name: "Kiambu County",
        cities: ["Thika", "Ruiru"],
        focusAreas: ["Mobile health clinics", "Nutrition services", "Clean water access"],
      },
      {
        name: "Mombasa County",
        cities: ["Mombasa"],
        focusAreas: ["Workforce skilling", "Climate resilience hubs"],
      },
      {
        name: "Turkana County",
        cities: ["Lodwar"],
        focusAreas: ["Drought response", "Maternal health"],
      },
    ],
  },
  {
    country: "India",
    regionalLead: "Neha Kapoor",
    states: [
      {
        name: "Maharashtra",
        cities: ["Mumbai", "Pune"],
        focusAreas: ["Social enterprise accelerators", "Financial inclusion"],
      },
      {
        name: "Karnataka",
        cities: ["Bengaluru"],
        focusAreas: ["Digital skills", "Climate adaptation"],
      },
      {
        name: "Assam",
        cities: ["Guwahati"],
        focusAreas: ["Agroforestry", "Flood resilience"],
      },
    ],
  },
];
