// The TGMA crew: partners first, then Wingmen, then support (the live site
// lists Diane Yates last; she is grouped with the partners here).
// Roles and credentials are translatable: see `Crew.members.<id>` in messages.

import type { Messages } from "next-intl";

/** Every crew id has a matching `Crew.members.<id>` entry in messages. */
export type CrewId = keyof Messages["Crew"]["members"];

export type CrewRank = "partner" | "wingman" | "support";

export interface CrewMember {
  id: CrewId;
  name: string;
  /** Used in "Apply with {firstName}". */
  firstName: string;
  rank: CrewRank;
  nmls?: string;
  /** Digital business card or personal site. */
  contactUrl: string;
  /** The advisor's own application landing page. */
  applyUrl: string;
  image: string;
  /** Certified Military Home Specialist® — featured on the VA page. */
  militarySpecialist?: boolean;
}

export const crew: CrewMember[] = [
  {
    id: "john-crivea",
    name: "John Crivea II",
    firstName: "John",
    rank: "partner",
    nmls: "302000",
    contactUrl: "https://dot.cards/johncrivea",
    applyUrl: "https://jc-lp.mytgma.com",
    image: "/images/crew/john-crivea.webp",
    militarySpecialist: true,
  },
  {
    id: "robert-balding",
    name: "Robert Balding",
    firstName: "Robert",
    rank: "partner",
    nmls: "2370200",
    contactUrl: "https://dot.cards/robertbalding",
    applyUrl: "https://rb-lp.mytgma.com",
    image: "/images/crew/robert-balding.webp",
    militarySpecialist: true,
  },
  {
    id: "alex-klein",
    name: "Alexandra “Alex” Klein",
    firstName: "Alex",
    rank: "partner",
    nmls: "1988317",
    contactUrl: "https://dot.cards/alexklein",
    applyUrl: "https://ak-lp.mytgma.com",
    image: "/images/crew/alex-klein.webp",
  },
  {
    id: "diane-yates",
    name: "Diane Yates",
    firstName: "Diane",
    rank: "partner",
    nmls: "319855",
    contactUrl: "https://dot.cards/dianeyates",
    applyUrl: "https://dy-lp.mytgma.com",
    image: "/images/crew/diane-yates.webp",
  },
  {
    id: "amaylia-aiken",
    name: "Amaylia Aiken",
    firstName: "Amaylia",
    rank: "wingman",
    nmls: "2068075",
    contactUrl: "https://dot.cards/amayliaaiken",
    applyUrl: "https://aa-lp.mytgma.com",
    image: "/images/crew/amaylia-aiken.webp",
  },
  {
    id: "monica-armatrading",
    name: "Monica Armatrading",
    firstName: "Monica",
    rank: "wingman",
    nmls: "2595578",
    contactUrl: "https://dot.cards/monicaarmatrading",
    applyUrl: "https://ma-lp.mytgma.com",
    image: "/images/crew/monica-armatrading.webp",
  },
  {
    id: "crystal-mccaster",
    name: "Crystal McCaster",
    firstName: "Crystal",
    rank: "wingman",
    nmls: "2730656",
    contactUrl: "https://dot.cards/crystalmccaster",
    applyUrl: "https://cm-lp.mytgma.com",
    image: "/images/crew/crystal-mccaster.webp",
  },
  {
    id: "khalia-cross",
    name: "Khalia Cross",
    firstName: "Khalia",
    rank: "wingman",
    nmls: "2579695",
    contactUrl: "https://moneygirllender.com/",
    applyUrl: "https://kc-lp.mytgma.com",
    image: "/images/crew/khalia-cross.webp",
  },
  {
    id: "john-ortiz",
    name: "John Ortiz",
    firstName: "John",
    rank: "wingman",
    nmls: "2507870",
    contactUrl: "https://dot.cards/johnortizmortgage",
    applyUrl: "https://jo-lp.mytgma.com",
    image: "/images/crew/john-ortiz.webp",
  },
  {
    id: "lavena-crivea",
    name: "LaVena Crivea",
    firstName: "LaVena",
    rank: "support",
    contactUrl: "https://dot.cards/lavenacrivea",
    applyUrl: "https://lc-lp.mytgma.com",
    image: "/images/crew/lavena-crivea.webp",
  },
];
