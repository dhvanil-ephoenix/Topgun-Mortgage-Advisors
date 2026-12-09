import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Briefcase, Building2, House, KeyRound, Medal, Stethoscope } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container, Section } from "@/components/site/section";

const audiences = [
  { key: "firstTime", href: "/solutions/core", Icon: KeyRound },
  { key: "military", href: "/va-home-loans", Icon: Medal },
  { key: "investors", href: "/solutions/specialty", Icon: Building2 },
  { key: "selfEmployed", href: "/solutions/strategic", Icon: Briefcase },
  { key: "medical", href: "/solutions/strategic", Icon: Stethoscope },
  { key: "homeowners", href: "/solutions/core", Icon: House },
] as const;

/** Who we help: one card per borrower type, each linking to the programs that fit. */
export async function Audiences() {
  const t = await getTranslations("Audiences");

  return (
    <Section id="who-we-help" space="lg">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="headline text-[clamp(2.6rem,6vw,5rem)]">{t("title")}</h2>
          <p className="text-lg leading-relaxed text-muted-foreground lg:pb-2">{t("body")}</p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map(({ key, href, Icon }) => (
            <li key={key}>
              <Link
                href={href}
                className="raised-soft group flex h-full flex-col rounded-[var(--radius-card)] p-7 transition-shadow active:pressed"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="well grid size-12 place-items-center rounded-[var(--radius-control)] text-accent-text">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <h3 className="font-display mt-6 text-2xl font-bold transition-colors group-hover:text-accent-text">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{t(`items.${key}.body`)}</p>
                <span className="label mt-6 text-accent-text">{t(`items.${key}.link`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
