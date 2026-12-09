import { getTranslations } from "next-intl/server";
import { categories, programsByCategory } from "@/content/programs";
import { crew } from "@/content/crew";
import { licensedStates, site } from "@/content/site";
import { JsonLd } from "@/components/site/json-ld";
import { requestOrigin } from "@/lib/origin";
import { areaServed, nmlsIdentifier, organizationId, postalAddress, websiteId, type SchemaNode } from "@/lib/schema";

/**
 * schema.org data for the business (homepage): who it is, its license, where
 * and when it works, the crew, and the loan programs it offers, plus the
 * WebSite node. URLs use the current request host, so render it inside
 * <Suspense>.
 */
export async function OrganizationJsonLd() {
  const t = await getTranslations("Metadata");
  const tHero = await getTranslations("Hero");
  const tCrew = await getTranslations("Crew");
  const tCat = await getTranslations("Categories");
  const tPrograms = await getTranslations("Programs");
  const origin = await requestOrigin();
  const orgId = organizationId(origin);

  const organization: SchemaNode = {
    "@type": ["FinancialService", "MortgageBroker"],
    "@id": orgId,
    name: t("siteName"),
    alternateName: "TGMA",
    legalName: "Mpire Financial Group LLC",
    slogan: `${tHero("titleLine1")} ${tHero("titleLine2")}`,
    description: t("description"),
    url: `${origin}/`,
    logo: { "@type": "ImageObject", url: `${origin}/images/brand/logo.png`, width: 1200, height: 262 },
    image: `${origin}/og/tgma-og.png`,
    telephone: site.phoneE164,
    email: site.email,
    identifier: nmlsIdentifier(site.nmls),
    address: postalAddress(),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    areaServed: areaServed(),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: site.phoneE164,
      email: site.email,
      areaServed: [...licensedStates],
      availableLanguage: "English",
    },
    employee: crew.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: tCrew(`ranks.${member.rank}`),
      description: tCrew(`members.${member.id}.credentials`),
      image: `${origin}${member.image}`,
      sameAs: [member.contactUrl],
      ...(member.nmls ? { identifier: nmlsIdentifier(member.nmls) } : {}),
      worksFor: { "@id": orgId },
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Loan programs",
      itemListElement: categories.map((category) => ({
        "@type": "OfferCatalog",
        name: tCat(`${category}.title`),
        url: `${origin}/solutions/${category}`,
        itemListElement: programsByCategory(category)
          .filter((p) => !p.parent)
          .map((p) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", serviceType: "Mortgage loan", name: tPrograms(`${p.id}.name`) },
          })),
      })),
    },
  };

  const website: SchemaNode = {
    "@type": "WebSite",
    "@id": websiteId(origin),
    url: `${origin}/`,
    name: t("siteName"),
    inLanguage: "en-US",
    publisher: { "@id": orgId },
  };

  return <JsonLd graph={[organization, website]} />;
}
