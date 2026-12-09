import { licensedStates, site } from "@/content/site";

/**
 * schema.org builders. Absolute URLs come from the request origin (see
 * src/lib/origin.ts), and every node that other nodes point at has a stable
 * `@id`, so search engines can join them into one entity graph.
 */

export type SchemaNode = Record<string, unknown>;

export const organizationId = (origin: string) => `${origin}/#organization`;
export const websiteId = (origin: string) => `${origin}/#website`;

const stateNames: Record<(typeof licensedStates)[number], string> = {
  AL: "Alabama",
  CA: "California",
  FL: "Florida",
  GA: "Georgia",
  IL: "Illinois",
  IN: "Indiana",
  MI: "Michigan",
  MN: "Minnesota",
  NC: "North Carolina",
  OH: "Ohio",
  PA: "Pennsylvania",
  SC: "South Carolina",
  TN: "Tennessee",
  VA: "Virginia",
};

/** The licensed states as schema.org `State` nodes. */
export const areaServed = () => licensedStates.map((code) => ({ "@type": "State", name: stateNames[code] }));

/** A light reference to the business, for pages that don't carry the full organization node. */
export const organizationRef = (origin: string, name: string): SchemaNode => ({
  "@type": ["FinancialService", "MortgageBroker"],
  "@id": organizationId(origin),
  name,
  url: `${origin}/`,
});

export const nmlsIdentifier = (value: string) => ({ "@type": "PropertyValue", propertyID: "NMLS", value });

export const postalAddress = () => ({
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
});

export interface Crumb {
  name: string;
  /** Site path, e.g. "/solutions". */
  path: string;
}

/** Home › … › current page. The last item is the page itself. */
export const breadcrumbList = (origin: string, crumbs: Crumb[]): SchemaNode => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: crumb.name,
    item: `${origin}${crumb.path === "/" ? "/" : crumb.path}`,
  })),
});

export const faqPage = (items: { q: string; a: string }[]): SchemaNode => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

/** A loan program as a schema.org `Service` offered by the business. */
export const loanService = (
  origin: string,
  provider: string,
  service: { name: string; description?: string; path?: string },
): SchemaNode => ({
  "@type": "Service",
  serviceType: "Mortgage loan",
  name: service.name,
  ...(service.description ? { description: service.description } : {}),
  ...(service.path ? { url: `${origin}${service.path}` } : {}),
  provider: organizationRef(origin, provider),
  areaServed: areaServed(),
});

/** An ordered list of items (`ItemList`), each wrapped in a `ListItem`. */
export const itemList = (name: string, url: string, items: SchemaNode[]): SchemaNode => ({
  "@type": "ItemList",
  name,
  url,
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
});
