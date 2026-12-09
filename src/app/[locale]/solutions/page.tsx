import type { Metadata } from "next";
import Image from "next/image";
import { getMessages, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { pageMetadata } from "@/lib/metadata";
import { itemList, loanService } from "@/lib/schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { OriginJsonLd } from "@/components/site/json-ld";
import { Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";
import {
  ProgramExplorer,
  type ExplorerCopy,
  type ExplorerProgram,
} from "@/components/solutions/program-explorer";
import { programs } from "@/content/programs";
import { media } from "@/content/media";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Solutions");
  return pageMetadata({ title: t("metaTitle"), description: t("metaDescription"), path: "/solutions" });
}

export default async function SolutionsPage() {
  const t = await getTranslations("Solutions");
  const tCat = await getTranslations("Categories");
  const tCrumbs = await getTranslations("Breadcrumbs");
  const tMeta = await getTranslations("Metadata");
  const tPrograms = await getTranslations("Programs");
  const tContact = await getTranslations("Contact");
  const messages = await getMessages();

  const explorerPrograms: ExplorerProgram[] = programs.map((p) => ({
    id: p.id,
    category: p.category,
    categoryLabel: tCat(`${p.category}.short`),
    tags: p.tags,
    name: tPrograms(`${p.id}.name`),
    body: tPrograms(`${p.id}.body`),
    parentName: p.parent ? tPrograms(`${p.parent}.name`) : undefined,
    footnote: p.footnote === "doctor",
  }));

  const copy: ExplorerCopy = {
    quiz: messages.Quiz,
    browseTitle: t("browseTitle"),
    browseBody: t("browseBody"),
    filterLabel: t("filterLabel"),
    all: t("all"),
    results: messages.Solutions.results,
    empty: t("empty"),
    clear: t("clear"),
    showMore: t.raw("showMore") as string,
    subItemOf: t.raw("subItemOf") as string,
    tags: messages.Tags,
    phoneHref: tContact("phoneHref"),
    call: t("call"),
  };

  return (
    <>
      {/* The three program families as services, for search engines. */}
      <Suspense>
        <OriginJsonLd
          graph={(origin) => [
            itemList(
              t("metaTitle"),
              `${origin}/solutions`,
              (["core", "strategic", "specialty"] as const).map((category) =>
                loanService(origin, tMeta("siteName"), {
                  name: tCat(`${category}.title`),
                  description: tCat(`${category}.body`),
                  path: `/solutions/${category}`,
                }),
              ),
            ),
          ]}
        />
      </Suspense>
      <Section space="none" className="overflow-hidden">
        <Image
          src={media.solutionsHero.src}
          alt=""
          fill
          priority
          sizes="(max-aspect-ratio: 1/1) 160vh, 100vw"
          quality={90}
          className="-z-20 object-cover opacity-70"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <Container className="pt-32 pb-16 md:pt-40 md:pb-20">
          <Breadcrumbs items={[{ name: tCrumbs("solutions"), path: "/solutions" }]} className="mb-8" />
          <h1 className="headline max-w-5xl text-[clamp(2.8rem,7vw,6rem)]">{t("title")}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">{t("body")}</p>
          <nav aria-label={t("browseTitle")} className="mt-10 flex flex-wrap gap-3">
            {(["core", "strategic", "specialty"] as const).map((category) => (
              <Button key={category} asChild variant="secondary" size="lg">
                <Link href={`/solutions/${category}`}>{tCat(`${category}.title`)}</Link>
              </Button>
            ))}
          </nav>
        </Container>
      </Section>

      <ProgramExplorer programs={explorerPrograms} copy={copy} />

      <Section tone="console" space="md">
        <Container className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="headline text-[clamp(2.2rem,5vw,3.75rem)]">{t("talk")}</h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">{t("talkBody")}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button asChild variant="primary" size="lg">
              <Link href="/#apply-online">{t("talk")}</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={tContact("phoneHref")}>
                <Phone aria-hidden />
                {tContact("phoneDisplay")}
              </a>
            </Button>
          </div>
        </Container>
        <Container className="mt-14 space-y-3 text-xs leading-relaxed text-muted-foreground">
          <p>{t("doctorFootnote")}</p>
          <p>{t("disclaimer")}</p>
        </Container>
      </Section>
    </>
  );
}
