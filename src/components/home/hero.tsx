import { getMessages, getTranslations } from "next-intl/server";
import { Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/site/section";
import type { MachineCopy } from "@/components/ui/mission-machine";
import { MissionHeroScene } from "@/components/home/mission-hero-scene";
import type { CaptionCopy } from "@/components/home/hero-captions/types";
import { GaugeRow, MachineReadouts, type HeroStat } from "@/components/home/hero-stats";
import { media } from "@/content/media";

export async function Hero() {
  const t = await getTranslations("Hero");
  const tBrand = await getTranslations("Brand");
  const tContact = await getTranslations("Contact");
  const tProof = await getTranslations("Proof");
  const messages = await getMessages();
  const copy = messages.Machine as MachineCopy;
  // Real, sourced numbers only.
  const stats: HeroStat[] = (["ccmp", "close", "programs", "states"] as const).map((k) => ({
    value: tProof(`${k}Value`),
    label: tProof(`${k}Label`),
  }));

  return (
    <Section id="home" space="none" className="overflow-hidden">
      {/* Below 1024px the step strip is hidden, so the hero is only as tall as its content. */}
      <div className="relative flex flex-col lg:block lg:min-h-svh">
        {/* The machine sits open on the right half of the hero, no frame; the stats are pinned around it.
            Its left edge fades out, so the floor shadow never ends in a hard line. */}
        <div className="order-2 w-full pb-12 sm:pb-16 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] lg:pt-20 lg:pb-0">
          <MissionHeroScene
            copy={copy}
            captions={messages.Hero.captions as CaptionCopy}
            poster={{ ...media.machinePoster, alt: t("posterAlt") }}
            className="relative aspect-[1600/930] w-full lg:aspect-auto lg:h-full lg:-translate-y-20 lg:[mask-image:linear-gradient(to_right,transparent,black_7%)]"
          />
          <MachineReadouts stats={stats} label={tProof("label")} />
        </div>

        <div className="container-site pointer-events-none relative z-10 order-1 pt-28 pb-10 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-24 lg:pb-24">
          <div className="pointer-events-auto max-w-xl lg:max-w-[42%]">
            <p className="label text-muted-foreground">
              {t("eyebrow")} <span className="mono-data ml-2 text-accent-text">{tBrand("nmls")}</span>
            </p>
            <h1 className="headline mt-6 text-[clamp(3.2rem,9vw,6.5rem)] lg:text-[clamp(3.6rem,5.4vw,6.25rem)]">
              <span className="block">{t("titleLine1")}</span>
              <span className="block">{t("titleLine2")}</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone/80 md:text-lg">{t("body")}</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button asChild variant="primary" size="lg">
                <Link href="#apply-online">{t("ctaPrimary")}</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href={tContact("phoneHref")}>
                  <Phone aria-hidden />
                  {t("ctaSecondary")}
                </a>
              </Button>
            </div>
            <GaugeRow stats={stats} label={tProof("label")} className="mt-10 lg:hidden" />
          </div>
        </div>
      </div>
    </Section>
  );
}
