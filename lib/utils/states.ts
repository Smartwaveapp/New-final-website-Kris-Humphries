/**
 * Normalized list of US states and the District of Columbia with
 * application-appropriate filtering helpers.
 */
export type StateOption = {
  code: string;
  name: string;
};

const EXCLUDED_STATE_CODES = new Set(["OH", "NY", "PA"]);

const US_STATE_OPTIONS: StateOption[] = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "DC", name: "District of Columbia" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" }
];

/**
 * List of states available for registrations, excluding markets
 * where the foundation currently operates unique programming.
 */
export const AVAILABLE_STATE_OPTIONS: StateOption[] = US_STATE_OPTIONS.filter(
  (state) => !EXCLUDED_STATE_CODES.has(state.code),
);

/**
 * Helpful lookup for quickly determining if a state can be selected
 * within the foundation's public forms.
 */
export function isStateAvailable(code: string): boolean {
  return !EXCLUDED_STATE_CODES.has(code.toUpperCase());
}

/**
 * Exporting the raw list for scenarios like admin tooling or where
 * a complete list (including excluded states) is required.
 */
export { US_STATE_OPTIONS };
