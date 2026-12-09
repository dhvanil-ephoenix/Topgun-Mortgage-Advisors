import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Medal } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";
import { crew } from "@/content/crew";
import { media } from "@/content/media";

export async function VaSpotlight() {
  const t = await getTranslations("VaSpotlight");
  const tVa = await getTranslations("Va");
  const tCrew = await getTranslations("Crew");
  const specialists = crew.filter((member) => member.militarySpecialist);

  return (
    <Section tone="console" space="none" className="overflow-hidden">
      <Container className="grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <h2 className="headline text-[clamp(2.4rem,5.5vw,4.5rem)]">{t("title")}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-bone/80">{t("body")}</p>

          <ul className="mt-8 flex flex-wrap gap-4">
            {specialists.map((member) => (
              <li key={member.id} className="raised flex items-center gap-3 rounded-full py-2 pr-5 pl-2">
                <Image
                  src={member.image}
                  alt={tCrew("photoAlt", { name: member.name })}
                  width={40}
                  height={50}
                  className="size-10 rounded-full object-cover object-top"
                />
                <span className="text-sm leading-tight">
                  {member.name}
                  <span className="mono-data mt-0.5 flex items-center gap-1 text-accent-text">
                    <Medal className="size-3" aria-hidden />
                    NMLS# {member.nmls}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <Button asChild variant="primary" size="lg" className="mt-10">
            <Link href="/va-home-loans">{t("cta")}</Link>
          </Button>
        </div>

        <div className="raised-soft rounded-[var(--radius-card)] p-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)]">
            <Image
              src={media.vaHero.src}
              alt={tVa("heroAlt")}
              fill
              sizes="(min-width: 1024px) 45vw, 92vw"
              quality={90}
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
