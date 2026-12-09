import { getTranslations } from "next-intl/server";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container, Section } from "@/components/site/section";
import { JsonLd } from "@/components/site/json-ld";
import { faqPage } from "@/lib/schema";

const keys = ["ccmp", "cmp", "speed", "va", "selfEmployed", "states", "who", "start"] as const;

/** Homepage FAQ, styled like the VA page's, with matching FAQPage schema. */
export async function HomeFaq() {
  const t = await getTranslations("HomeFaq");
  const items = keys.map((key) => ({ key, q: t(`items.${key}.q`), a: t(`items.${key}.a`) }));

  return (
    <Section id="faq" space="lg">
      <JsonLd graph={[faqPage(items)]} />
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="headline text-[clamp(2.4rem,5vw,4rem)]">{t("title")}</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted-foreground">{t("body")}</p>
        </div>
        <Accordion type="single" collapsible className="gap-4">
          {items.map(({ key, q, a }) => (
            <AccordionItem
              key={key}
              value={key}
              className="raised rounded-[var(--radius-card)] border-0 px-6 transition-shadow not-last:border-b-0 data-[state=open]:pressed"
            >
              <AccordionTrigger className="py-6 font-display text-lg font-bold hover:no-underline md:text-xl">{q}</AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
