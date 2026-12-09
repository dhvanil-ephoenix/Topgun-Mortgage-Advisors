import { getTranslations } from "next-intl/server";
import { ClipboardCheck, MessagesSquare, Phone, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";

const points = [
  { key: "plan", Icon: ClipboardCheck },
  { key: "speed", Icon: Timer },
  { key: "comms", Icon: MessagesSquare },
] as const;

/** For real estate agents: why a buyer with a TGMA plan makes a stronger offer. */
export async function Partners() {
  const t = await getTranslations("Partners");
  const tContact = await getTranslations("Contact");

  return (
    <Section id="for-agents" tone="console" space="lg">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="headline text-[clamp(2.4rem,5vw,4rem)]">{t("title")}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{t("body")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="primary" size="lg">
              <a href="#contact-us">{t("cta")}</a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={tContact("phoneHref")}>
                <Phone aria-hidden />
                {tContact("phoneDisplay")}
              </a>
            </Button>
          </div>
        </div>

        <ul className="grid gap-4">
          {points.map(({ key, Icon }) => (
            <li key={key} className="raised-soft flex gap-5 rounded-[var(--radius-card)] p-6">
              <span className="well grid size-12 shrink-0 place-items-center rounded-[var(--radius-control)] text-accent-text">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">{t(`points.${key}.title`)}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{t(`points.${key}.body`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
