import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";
import { Eyebrow } from "@/components/site/eyebrow";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <Section tone="console" space="none">
      <Container className="flex min-h-svh flex-col items-start justify-center py-32">
        <Eyebrow className="mono-data">404</Eyebrow>
        <h1 className="headline mt-6 text-[clamp(3rem,10vw,8rem)]">{t("title")}</h1>
        <p className="mt-6 max-w-md text-lg text-muted-foreground">{t("description")}</p>
        <Button asChild variant="primary" size="lg" className="mt-10">
          <Link href="/">
            {t("backHome")}
          </Link>
        </Button>
      </Container>
    </Section>
  );
}
