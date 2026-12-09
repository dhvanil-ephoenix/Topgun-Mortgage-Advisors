// Every loan program from the live site's three solution pages.
// Names and descriptions are translatable: see `Programs.<id>` in messages.
// `parent` marks the "—" sub-items (e.g. LTR under DSCR).

import type { Messages } from "next-intl";

/** Every program id has a matching `Programs.<id>` entry in messages. */
export type ProgramId = keyof Messages["Programs"];

export const categories = ["core", "strategic", "specialty"] as const;
export type Category = (typeof categories)[number];

export const programTags = [
  "buy",
  "refinance",
  "cash-out",
  "low-down",
  "military",
  "investor",
  "self-employed",
  "non-citizen",
  "unique-property",
  "commercial",
] as const;
export type ProgramTag = (typeof programTags)[number];

export interface Program {
  id: ProgramId;
  category: Category;
  tags: ProgramTag[];
  parent?: ProgramId;
  /** Shows the Doctor Loans eligibility footnote. */
  footnote?: "doctor";
}

const p = (
  id: ProgramId,
  category: Category,
  tags: ProgramTag[],
  extra: Partial<Program> = {},
): Program => ({ id, category, tags, ...extra });

export const programs: Program[] = [
  // Core Financial Solutions
  p("conventional", "core", ["buy", "refinance"]),
  p("va", "core", ["buy", "refinance", "military", "low-down"]),
  p("fha", "core", ["buy", "refinance", "low-down"]),
  p("usda", "core", ["buy", "low-down"]),
  p("renovation", "core", ["buy", "refinance"]),
  p("down-payment-assistance", "core", ["buy", "low-down"]),
  p("heloc", "core", ["cash-out"]),
  p("heloan", "core", ["cash-out"]),
  p("reverse-cashflow", "core", ["cash-out", "refinance"]),
  p("reverse-purchase", "core", ["buy"]),
  p("permanent-resident", "core", ["buy", "refinance", "non-citizen"]),
  p("high-balance", "core", ["buy", "refinance"]),
  p("jumbo", "core", ["buy", "refinance"]),
  p("super-jumbo", "core", ["buy", "refinance"]),
  p("daca", "core", ["buy", "non-citizen"]),
  p("modular", "core", ["buy", "unique-property"]),
  p("manufactured", "core", ["buy", "unique-property"]),
  p("chattel", "core", ["buy", "unique-property"]),

  // Strategic Financial Solutions
  p("doctor", "strategic", ["buy", "refinance", "low-down"], { footnote: "doctor" }),
  p("asset-utilization", "strategic", ["buy", "refinance", "self-employed"]),
  p("interest-only", "strategic", ["buy", "refinance"]),
  p("self-employed", "strategic", ["buy", "refinance", "self-employed"]),
  p("bank-statement", "strategic", ["buy", "refinance", "self-employed"]),
  p("pl-cpa", "strategic", ["buy", "refinance", "self-employed"]),
  p("pl-owner", "strategic", ["buy", "refinance", "self-employed"]),
  p("income-1099", "strategic", ["buy", "refinance", "self-employed"]),
  p("income-1099-to-w2", "strategic", ["buy", "refinance"], { parent: "income-1099" }),
  p("income-w2-to-1099", "strategic", ["buy", "refinance", "self-employed"], {
    parent: "income-1099",
  }),
  p("bbys", "strategic", ["buy"]),
  p("bridge-strategic", "strategic", ["buy", "cash-out"]),
  p("forty-year", "strategic", ["buy", "refinance"]),
  p("dscr-strategic", "strategic", ["investor"]),
  p("foreign-nationals", "strategic", ["buy", "non-citizen"]),
  p("non-permanent-residents", "strategic", ["buy", "refinance", "non-citizen"]),
  p("itin", "strategic", ["buy", "refinance", "non-citizen"]),
  p("balloon-conversion", "strategic", ["refinance"]),
  p("sba", "strategic", ["commercial"]),
  p("portfolio", "strategic", ["buy", "refinance", "unique-property"]),

  // Specialty Financial Solutions
  p("fix-and-flip", "specialty", ["investor"]),
  p("dscr", "specialty", ["investor"]),
  p("dscr-ltr", "specialty", ["investor"], { parent: "dscr" }),
  p("dscr-str", "specialty", ["investor"], { parent: "dscr" }),
  p("dscr-no-ratio", "specialty", ["investor"]),
  p("hard-money", "specialty", ["investor"]),
  p("condotel", "specialty", ["buy", "unique-property", "investor"]),
  p("no-income", "specialty", ["buy", "refinance", "self-employed"]),
  p("bridge", "specialty", ["buy", "cash-out"]),
  p("one-time-close", "specialty", ["buy", "unique-property"]),
  p("ground-up", "specialty", ["buy", "unique-property", "investor"]),
  p("commercial", "specialty", ["commercial", "investor"]),
  p("commercial-small", "specialty", ["commercial", "investor"], { parent: "commercial" }),
  p("commercial-large", "specialty", ["commercial", "investor"], { parent: "commercial" }),
  p("hotel", "specialty", ["commercial", "investor"], { parent: "commercial" }),
  p("cannabis", "specialty", ["commercial"]),
  p("international", "specialty", ["buy", "non-citizen"]),
  p("tech-funding", "specialty", ["commercial"]),
  p("home-equity-agreement", "specialty", ["cash-out"]),
];

export const programsByCategory = (category: Category) =>
  programs.filter((program) => program.category === category);
