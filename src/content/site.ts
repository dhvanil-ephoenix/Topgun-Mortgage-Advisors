// Non-translatable business facts. Display strings live in messages (Contact, Brand).

export const licensedStates = [
  "AL",
  "CA",
  "FL",
  "GA",
  "IL",
  "IN",
  "MI",
  "MN",
  "NC",
  "OH",
  "PA",
  "SC",
  "TN",
  "VA",
] as const;
export type LicensedState = (typeof licensedStates)[number];

export const site = {
  /** When page content last changed (ISO date). Feeds the sitemap's lastmod; update it with content edits. */
  contentUpdated: "2026-10-16",
  phoneE164: "+18448458462",
  email: "tgma_help@mpirefi.com",
  nmls: "2108504",
  nmlsAccessUrl: "https://www.nmlsconsumeraccess.org/",
  address: {
    street: "189 S Orange Ave, Ste 2020",
    city: "Orlando",
    region: "FL",
    postalCode: "32801",
    country: "US",
  },
} as const;
