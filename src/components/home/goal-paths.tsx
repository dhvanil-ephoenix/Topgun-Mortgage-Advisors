import { getTranslations } from "next-intl/server";
import { Award, BadgeCheck, House, MapPin, Medal, RefreshCcw, TrendingUp } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container, Section } from "@/components/site/section";
import { EqualHousingIcon } from "@/components/site/equal-housing";
import { site } from "@/content/site";

const goals = [
  { key: "buy", href: "/solutions/core", Icon: House },
  { key: "refinance", href: "/solutions#loan-finder", Icon: RefreshCcw },
  { key: "va", href: "/va-home-loans", Icon: Medal },
  { key: "invest", href: "/solutions/specialty", Icon: TrendingUp },
] as const;

/**
 * Right under the hero: four quick paths by goal, then the licensing and
 * credentials row (real designations only).
 */
export async function GoalPaths() {
  const t = await getTranslations("Goals");
  const tCommon = await getTranslations("Common");

  return (
    <Section id="your-mission" tone="console" space="md">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="headline text-[clamp(2.4rem,5vw,4rem)]">{t("title")}</h2>
          <p className="text-lg leading-relaxed text-muted-foreground lg:pb-2">{t("body")}</p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {goals.map(({ key, href, Icon }) => (
            <li key={key}>
              <Link
                href={href}
                className="raised-soft group flex h-full flex-col gap-5 rounded-[var(--radius-card)] p-6 transition-shadow active:pressed"
              >
                <span className="well grid size-12 place-items-center rounded-[var(--radius-control)] text-accent-text">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <h3 className="font-display text-xl font-bold transition-colors group-hover:text-accent-text">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`items.${key}.body`)}</p>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <ul aria-label={t("trust.label")} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-bone/80">
          <li className="flex items-center gap-2.5">
            <EqualHousingIcon className="size-7" />
            {t("trust.eho")}
          </li>
          <li>
            <a
              href={site.nmlsAccessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-2 flex items-center gap-2.5 py-2 transition-colors hover:text-accent-text"
            >
              <BadgeCheck className="size-5 text-accent-text" aria-hidden />
              {t("trust.nmls")}
              <span className="sr-only">
                {t("trust.nmlsAccess")} {tCommon("opensInNewTab")}
              </span>
            </a>
          </li>
          <li className="flex items-center gap-2.5">
            <Medal className="size-5 text-accent-text" aria-hidden />
            {t("trust.cmhs")}
          </li>
          <li className="flex items-center gap-2.5">
            <Award className="size-5 text-accent-text" aria-hidden />
            {t("trust.cma")}
          </li>
          <li className="flex items-center gap-2.5">
            <MapPin className="size-5 text-accent-text" aria-hidden />
            {t("trust.states")}
          </li>
        </ul>
      </Container>
    </Section>
  );
}
