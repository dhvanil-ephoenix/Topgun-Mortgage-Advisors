import { getTranslations } from "next-intl/server";
import { Compass, Layers, Target } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";
import { BriefingList } from "@/components/ui/briefing-list";
import { programsByCategory, type Category } from "@/content/programs";

const icons: Record<Category, React.ComponentType<{ className?: string }>> = {
  core: Layers,
  strategic: Target,
  specialty: Compass,
};

export async function SolutionsTeaser() {
  const t = await getTranslations("SolutionsTeaser");
  const tCat = await getTranslations("Categories");
  const tCommon = await getTranslations("Common");
  const tSolutions = await getTranslations("Solutions");
  const tPrograms = await getTranslations("Programs");

  const items = (["core", "strategic", "specialty"] as const).map((category) => {
    const Icon = icons[category];
    const programs = programsByCategory(category).filter((p) => !p.parent);
    return {
      id: category,
      title: tCat(`${category}.title`),
      meta: tCommon("programs", { count: programs.length }),
      tags: programs.slice(0, 4).map((p) => tPrograms(`${p.id}.name`)),
      body: tCat(`${category}.body`),
      href: `/solutions/${category}`,
      icon: <Icon className="size-5" aria-hidden />,
    };
  });

  return (
    <Section id="our-solutions" tone="alu" space="lg">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="headline text-[clamp(2.6rem,6vw,5rem)]">{t("title")}</h2>
          <div className="lg:pb-2">
            <p className="text-lg leading-relaxed text-muted-foreground">{t("body")}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button asChild variant="primary" size="lg">
                <Link href="/solutions">{t("cta")}</Link>
              </Button>
              <span className="text-sm text-muted-foreground">{t("ctaHint")}</span>
            </div>
          </div>
        </div>

        <BriefingList items={items} className="mt-16" />

        <p className="mt-10 max-w-4xl text-xs leading-relaxed text-muted-foreground">
          {tSolutions("doctorFootnote")}
        </p>
      </Container>
    </Section>
  );
}
