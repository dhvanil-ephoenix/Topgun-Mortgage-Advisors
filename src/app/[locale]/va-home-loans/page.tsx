import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/metadata";
import { loanService } from "@/lib/schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { OriginJsonLd } from "@/components/site/json-ld";
import { BadgeDollarSign, Medal, Phone, ShieldCheck, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container, Section } from "@/components/site/section";
import { Eyebrow } from "@/components/site/eyebrow";
import { BriefingList } from "@/components/ui/briefing-list";
import { crew } from "@/content/crew";
import { media } from "@/content/media";
import type { ProgramId } from "@/content/programs";

const vaPrograms: ProgramId[] = ["va", "renovation", "manufactured", "down-payment-assistance"];
const faqKeys = ["eligible", "coe", "down", "fee", "again", "condo"] as const;
const benefitKeys = [
  { key: "down", icon: BadgeDollarSign },
  { key: "pmi", icon: ShieldCheck },
  { key: "crew", icon: Users },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Va");
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), path: "/va-home-loans" });
}

export default async function VaPage() {
  const t = await getTranslations("Va");
  const tPrograms = await getTranslations("Programs");
  const tCrew = await getTranslations("Crew");
  const tApply = await getTranslations("ApplyOnline");
  const tContact = await getTranslations("Contact");
  const tCommon = await getTranslations("Common");
  const tCrumbs = await getTranslations("Breadcrumbs");
  const tMeta = await getTranslations("Metadata");
  const specialists = crew.filter((member) => member.militarySpecialist);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqKeys.map((key) => ({
      "@type": "Question",
      name: t(`faq.items.${key}.q`),
      acceptedAnswer: { "@type": "Answer", text: t(`faq.items.${key}.a`) },
    })),
  };

  const subnav = [
    { id: "benefits", label: t("subnav.benefits") },
    { id: "programs", label: t("subnav.programs") },
    { id: "specialists", label: t("subnav.specialists") },
    { id: "faq", label: t("subnav.faq") },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* The VA loan as a service, for search engines (the FAQ schema is above). */}
      <Suspense>
        <OriginJsonLd
          graph={(origin) => [
            loanService(origin, tMeta("siteName"), {
              name: t("metaTitle"),
              description: t("metaDescription"),
              path: "/va-home-loans",
            }),
          ]}
        />
      </Suspense>

      {/* Split hero: on the white theme the flag reads best as a full-strength photo card. */}
      <Section space="none" className="overflow-hidden">
        <Container className="grid min-h-[88svh] items-center gap-10 pt-32 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-36 lg:pb-20">
          <div>
            <Breadcrumbs items={[{ name: tCrumbs("va"), path: "/va-home-loans" }]} className="mb-8" />
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h1 className="headline mt-6 max-w-4xl text-[clamp(3rem,6.4vw,6rem)]">{t("title")}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/85">{t("body")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="primary" size="lg">
                <Link href="#specialists">{t("ctaPrimary")}</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href={tContact("phoneHref")}>
                  <Phone aria-hidden />
                  {t("ctaSecondary")}
                </a>
              </Button>
            </div>
          </div>
          <div className="raised-soft rounded-[var(--radius-card)] p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] lg:aspect-[5/6]">
              <Image
                src={media.vaHero.src}
                alt={t("heroAlt")}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 92vw"
                quality={90}
                className="object-cover object-[28%_center]"
              />
            </div>
          </div>
        </Container>
      </Section>

      <nav aria-label={t("subnav.label")} className="tone-console sticky top-16 z-40 bg-gunmetal-900 shadow-[0_10px_24px_-14px_#c1c5cb] md:top-20">
        <Container>
          <ul className="flex gap-6 overflow-x-auto py-4 [scrollbar-width:none]">
            {subnav.map((item) => (
              <li key={item.id} className="shrink-0">
                <a href={`#${item.id}`} className="label text-muted-foreground transition-colors hover:text-accent-text">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Section id="benefits" space="lg">
        <Container>
          <h2 className="headline max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)]">{t("benefits.title")}</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {benefitKeys.map(({ key, icon: Icon }) => (
              <article key={key} className="raised-soft rounded-[var(--radius-card)] p-7">
                <span className="well grid size-14 place-items-center rounded-[var(--radius-control)]">
                  <Icon className="size-6 text-accent-text" aria-hidden />
                </span>
                <h3 className="font-display mt-6 text-2xl font-bold">{t(`benefits.items.${key}.title`)}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{t(`benefits.items.${key}.body`)}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="programs" tone="alu" space="lg">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <h2 className="headline text-[clamp(2.4rem,5.5vw,4.5rem)]">{t("programs.title")}</h2>
            </div>
            <p className="text-lg text-muted-foreground">{t("programs.body")}</p>
          </div>
          <BriefingList
            className="mt-14"
            items={vaPrograms.map((id) => ({
              id,
              title: tPrograms(`${id}.name`),
              body: tPrograms(`${id}.body`),
            }))}
          />
        </Container>
      </Section>

      <Section id="specialists" space="lg">
        <Container>
          <h2 className="headline max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)]">{t("specialists.title")}</h2>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{t("specialists.body")}</p>
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {specialists.map((member) => (
              <li key={member.id}>
                <article className="raised-soft grid gap-4 overflow-hidden rounded-[var(--radius-card)] p-3 sm:grid-cols-[200px_1fr]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] sm:aspect-auto">
                    <Image src={member.image} alt={tCrew("photoAlt", { name: member.name })} fill sizes="(min-width: 640px) 320px, 92vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col p-6">
                    <p className="label flex items-center gap-2 text-accent-text">
                      <Medal className="size-4" aria-hidden />
                      {tCrew(`ranks.${member.rank}`)}
                    </p>
                    <h3 className="headline mt-3 text-3xl">{member.name}</h3>
                    <p className="mono-data mt-2 text-muted-foreground">NMLS# {member.nmls}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-bone/80">
                      {tCrew(`members.${member.id}.credentials`)}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <Button asChild variant="primary" size="md">
                        <a href={member.applyUrl} target="_blank" rel="noopener noreferrer">
                          {tApply("apply", { name: member.firstName })}
                          <span className="sr-only">{tCommon("opensInNewTab")}</span>
                        </a>
                      </Button>
                      <Button asChild variant="secondary" size="md">
                        <a href={member.contactUrl} target="_blank" rel="noopener noreferrer">
                          {tApply("contact")}
                        </a>
                      </Button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <div className="mt-16 max-w-3xl border-l-2 border-gold-500 pl-6">
            <h3 className="font-display text-2xl font-bold">{t("process.title")}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{t("process.body")}</p>
          </div>
        </Container>
      </Section>

      <Section id="faq" tone="alu" space="lg">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="headline text-[clamp(2.4rem,5vw,4rem)]">{t("faq.title")}</h2>
          </div>
          <Accordion type="single" collapsible className="gap-4">
            {faqKeys.map((key) => (
              <AccordionItem
                key={key}
                value={key}
                className="raised rounded-[var(--radius-card)] border-0 px-6 transition-shadow not-last:border-b-0 data-[state=open]:pressed"
              >
                <AccordionTrigger className="py-6 font-display text-lg font-bold hover:no-underline md:text-xl">
                  {t(`faq.items.${key}.q`)}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {t(`faq.items.${key}.a`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </Section>

      <Section space="lg" className="text-center">
        <Container>
          <h2 className="headline mx-auto max-w-4xl text-[clamp(2.6rem,6vw,5rem)]">{t("closing.title")}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">{t("closing.body")}</p>
          <Button asChild variant="primary" size="lg" className="mt-8">
            <Link href="/#apply-online">{t("closing.cta")}</Link>
          </Button>
          <p className="mx-auto mt-16 max-w-3xl text-xs leading-relaxed text-muted-foreground">{t("disclaimer")}</p>
        </Container>
      </Section>
    </>
  );
}
