import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { IdCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";
import { crew } from "@/content/crew";

export async function ApplyOnline() {
  const t = await getTranslations("ApplyOnline");
  const tCrew = await getTranslations("Crew");
  const tCommon = await getTranslations("Common");

  return (
    <Section id="apply-online" space="lg" className="overflow-hidden">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="headline text-[clamp(2.6rem,6.5vw,5.5rem)]">{t("title")}</h2>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:justify-self-end">{t("body")}</p>
        </div>

        <ul
          aria-label={t("listLabel")}
          className="mt-14 grid gap-6 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 xl:grid-cols-5"
        >
          {crew.map((member) => (
            <li
              key={member.id}
              className="raised-soft grid grid-cols-[38%_1fr] gap-4 rounded-[var(--radius-card)] p-3 sm:flex sm:flex-col"
            >
              <div className="relative min-h-full overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] sm:aspect-[4/5] sm:min-h-0">
                <Image
                  src={member.image}
                  alt={tCrew("photoAlt", { name: member.name })}
                  fill
                  sizes="(min-width: 1280px) 17vw, (min-width: 1024px) 29vw, (min-width: 640px) 45vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col py-1 pr-1 sm:px-2 sm:pb-2">
                <p className="label text-accent-text">{tCrew(`ranks.${member.rank}`)}</p>
                <h3 className="headline mt-1.5 text-xl sm:text-2xl">{member.name}</h3>
                {member.nmls && (
                  <p className="mono-data mt-1.5 text-muted-foreground">{tCrew("nmls", { nmls: member.nmls })}</p>
                )}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-bone/75">
                  {tCrew(`members.${member.id}.credentials`)}
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Button asChild variant="primary" size="md" className="w-full">
                    <a href={member.applyUrl} target="_blank" rel="noopener noreferrer">
                      {t("apply", { name: member.firstName })}
                      <span className="sr-only">{tCommon("opensInNewTab")}</span>
                    </a>
                  </Button>
                  <Button asChild variant="secondary" size="md" className="w-full">
                    <a href={member.contactUrl} target="_blank" rel="noopener noreferrer">
                      <IdCard aria-hidden />
                      {t("contact")}
                      <span className="sr-only">{tCommon("opensInNewTab")}</span>
                    </a>
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
