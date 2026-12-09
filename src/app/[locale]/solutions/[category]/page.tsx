import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { itemList, loanService } from "@/lib/schema";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { OriginJsonLd } from "@/components/site/json-ld";
import { Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";
import { BriefingList } from "@/components/ui/briefing-list";
import { categories, programsByCategory, type Category } from "@/content/programs";

type Props = PageProps<"/[locale]/solutions/[category]">;

const isCategory = (value: string): value is Category =>
  (categories as readonly string[]).includes(value);

export function generateStaticParams() {
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};
  const t = await getTranslations("Categories");
  return pageMetadata({
    title: t(`${category}.title`),
    description: t(`${category}.metaDescription`),
    path: `/solutions/${category}`,
  });
}

// `params` is URL data, so the part that reads it sits behind Suspense
// (Next 16: "Move URL data behind Suspense"). All three categories are still
// prerendered through generateStaticParams.
export default function CategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-gunmetal-900" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Pick<Props, "params">) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  const t = await getTranslations("Solutions");
  const tCat = await getTranslations("Categories");
  const tPrograms = await getTranslations("Programs");
  const tTags = await getTranslations("Tags");
  const tCommon = await getTranslations("Common");
  const tContact = await getTranslations("Contact");
  const tCrumbs = await getTranslations("Breadcrumbs");
  const tMeta = await getTranslations("Metadata");

  const list = programsByCategory(category);
  const index = categories.indexOf(category);
  const next = categories[(index + 1) % categories.length];
  const hasDoctor = list.some((p) => p.footnote === "doctor");

  return (
    <>
      {/* This family's programs as services, for search engines. */}
      <Suspense>
        <OriginJsonLd
          graph={(origin) => [
            itemList(
              tCat(`${category}.title`),
              `${origin}/solutions/${category}`,
              list.map((p) =>
                loanService(origin, tMeta("siteName"), {
                  name: tPrograms(`${p.id}.name`),
                  description: tPrograms(`${p.id}.body`),
                }),
              ),
            ),
          ]}
        />
      </Suspense>
      <Section tone="console" space="none">
        <Container className="pt-32 pb-16 md:pt-40 md:pb-24">
          <Breadcrumbs
            items={[
              { name: tCrumbs("solutions"), path: "/solutions" },
              { name: tCat(`${category}.title`), path: `/solutions/${category}` },
            ]}
          />
          <h1 className="headline mt-8 max-w-5xl text-[clamp(2.8rem,7vw,6rem)]">{tCat(`${category}.title`)}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/80">{tCat(`${category}.body`)}</p>
          <p className="label mt-6 text-accent-text">
            {tCommon("programs", { count: list.filter((p) => !p.parent).length })}
          </p>
        </Container>
      </Section>

      <Section tone="alu" space="md">
        <Container>
          <BriefingList
            split
            items={list.map((p) => ({
              id: p.id,
              title: `${tPrograms(`${p.id}.name`)}${p.footnote ? "*" : ""}`,
              meta: p.parent ? t("subItemOf", { parent: tPrograms(`${p.parent}.name`) }) : undefined,
              body: tPrograms(`${p.id}.body`),
              tags: p.tags.map((tag) => tTags(tag)),
              nested: Boolean(p.parent),
            }))}
          />
          <div className="mt-12 space-y-3 text-xs leading-relaxed text-muted-foreground">
            {hasDoctor && <p>{t("doctorFootnote")}</p>}
            <p>{t("disclaimer")}</p>
          </div>
        </Container>
      </Section>

      <Section tone="console" space="md">
        <Container className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="headline text-[clamp(2rem,4.5vw,3.5rem)]">{t("talk")}</h2>
            <p className="mt-4 max-w-xl text-muted-foreground">{t("talkBody")}</p>
            <div className="mt-7 flex flex-wrap gap-4">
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
          </div>
          <Link href={`/solutions/${next}`} className="raised group rounded-[var(--radius-card)] px-6 py-5 text-right transition-shadow active:pressed">
            <span className="label text-muted-foreground">{t("nextCategory")}</span>
            <span className="headline mt-2 block text-2xl transition-colors group-hover:text-accent-text md:text-3xl">
              {tCat(`${next}.title`)}
            </span>
          </Link>
        </Container>
      </Section>
    </>
  );
}
