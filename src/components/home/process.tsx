import { getTranslations } from "next-intl/server";
import { ProcessTimeline } from "@/components/ui/process-timeline";
import { media } from "@/content/media";

const steps = ["apply", "ccmp", "review", "cmp", "contract", "clear", "keys"] as const;

export async function Process() {
  const t = await getTranslations("Process");

  return (
    <ProcessTimeline
      id="our-process"
      className="tone-console bg-gunmetal-900"
      title={t("title")}
      period={t("period")}
      image={{ ...media.processKeys, alt: t("imageAlt") }}
      items={steps.map((id) => ({
        id,
        label: t(`items.${id}.label`),
        title: t(`items.${id}.title`),
        body: t(`items.${id}.body`),
      }))}
    />
  );
}
