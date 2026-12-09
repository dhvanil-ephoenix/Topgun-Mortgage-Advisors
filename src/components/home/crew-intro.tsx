import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Container, Section } from "@/components/site/section";
import { BackgroundVideo } from "@/components/site/background-video";
import { media } from "@/content/media";

export async function CrewIntro() {
  const t = await getTranslations("CrewIntro");

  return (
    <Section id="our-crew" tone="console" space="none" className="overflow-hidden">
      <BackgroundVideo
        poster={media.flightPoster.src}
        sources={[
          { src: "/media/flight.webm", type: "video/webm" },
          { src: "/media/flight.mp4", type: "video/mp4" },
        ]}
        className="absolute inset-0 -z-20 size-full opacity-60"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-gunmetal-900)_25%,rgb(244_245_247/0.82)_60%,rgb(244_245_247/0.45)),linear-gradient(0deg,var(--color-gunmetal-900),transparent_45%)]"
      />

      <Container className="py-24 md:py-32">
        <div className="max-w-2xl">
          <h2 className="headline text-[clamp(2.8rem,7vw,6rem)]">{t("title")}</h2>
          <p className="mt-6 text-base leading-relaxed text-bone/85 md:text-lg">{t("body")}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t("squadron")}</p>
          <Button asChild variant="secondary" size="lg" className="mt-9">
            <Link href="#apply-online">{t("cta")}</Link>
          </Button>
        </div>

        {/* Phones: the team photo keeps a readable size and swipes sideways. */}
        <div className="raised-soft mt-16 overflow-hidden rounded-[var(--radius-card)] p-2 md:mt-20">
          <div className="overflow-x-auto overscroll-x-contain rounded-[calc(var(--radius-card)-0.5rem)] [scrollbar-width:none] md:overflow-visible">
            <Image
              src={media.crewStrip.src}
              width={media.crewStrip.width}
              height={media.crewStrip.height}
              alt={t("photoAlt")}
              sizes="(min-width: 1408px) 1312px, (min-width: 768px) 92vw, 760px"
              className="h-auto w-[760px] max-w-none md:w-full md:max-w-full"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
