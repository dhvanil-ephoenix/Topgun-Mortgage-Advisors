import { getTranslations } from "next-intl/server";
import { ClipboardCheck, FileCheck2 } from "lucide-react";
import { Container, Section } from "@/components/site/section";
import { CinematicReveal } from "@/components/ui/cinematic-reveal";
import { media } from "@/content/media";

export async function Mission() {
  const t = await getTranslations("Mission");

  const plans = [
    { icon: ClipboardCheck, title: t("ccmpTitle"), body: t("ccmpBody"), tag: "CCMP" },
    { icon: FileCheck2, title: t("cmpTitle"), body: t("cmpBody"), tag: "CMP" },
  ];

  return (
    <Section id="our-mission" space="none">
      <CinematicReveal
        center={{ ...media.missionCenter, alt: t("images.center") }}
        parallax={[
          { ...media.missionA, alt: t("images.a"), start: -200, end: 200, className: "w-1/2 md:w-1/3" },
          { ...media.missionB, alt: t("images.b"), start: 200, end: -250, className: "mx-auto w-3/4 md:w-2/3" },
          { ...media.missionC, alt: t("images.c"), start: -200, end: 200, className: "ml-auto w-1/2 md:w-1/3" },
          { ...media.missionD, alt: t("images.d"), start: 0, end: -500, className: "ml-6 w-2/3 md:ml-24 md:w-5/12" },
        ]}
        overlay={
          <h2 className="headline text-[clamp(3rem,9vw,8rem)] text-white [text-shadow:0_6px_40px_rgb(0_0_0/0.6)]">
            {t("title")}
          </h2>
        }
      />

      <Container className="relative pb-24 md:pb-36">
        <p className="headline max-w-4xl text-[clamp(1.9rem,4.4vw,3.6rem)] text-bone">
          {t("lead")}
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {plans.map(({ icon: Icon, title, body, tag }) => (
            <article key={tag} className="raised-soft rounded-[var(--radius-card)] p-7 md:p-9">
              <div className="well grid size-14 place-items-center rounded-[var(--radius-control)]">
                <Icon className="size-6 text-accent-text" aria-hidden />
              </div>
              <h3 className="font-display mt-7 text-2xl font-bold md:text-3xl">{title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-3xl text-lg leading-relaxed text-bone/80">{t("closing")}</p>
      </Container>
    </Section>
  );
}
