import { Fragment } from "react";
import { getMessages, getTranslations } from "next-intl/server";
import { Container, Section } from "@/components/site/section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";

type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] };

interface LegalDoc {
  title: string;
  effectiveDate: string;
  intro: Block[];
  sections: { id: string; number: string; title: string; blocks: Block[] }[];
}

const LINK = /\[([^\]]+)\]\(([^)]+)\)|([\w.+-]+@[\w-]+\.[\w.]+)/g;

/** Renders `[label](url)` links and bare emails inside legal copy. */
function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href, email] = match;
    parts.push(text.slice(last, match.index));
    const url = email ? `mailto:${email}` : href;
    const external = url.startsWith("http") && !url.includes("topgunmortgageadvisors.com");
    parts.push(
      <a
        key={match.index}
        href={url}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="text-accent-text underline underline-offset-2"
      >
        {email ?? label}
      </a>,
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <Fragment key={i}>
          {block.type === "p" && (
            <p className="mt-4 leading-relaxed text-ink-muted">
              <Inline text={block.text} />
            </p>
          )}
          {block.type === "h" && <h3 className="font-display mt-8 text-lg font-bold">{block.text}</h3>}
          {block.type === "list" && (
            <ul className="mt-4 space-y-2 pl-5 text-ink-muted marker:text-gold-800 [list-style:square]">
              {block.items.map((item) => (
                <li key={item} className="leading-relaxed">
                  <Inline text={item} />
                </li>
              ))}
            </ul>
          )}
        </Fragment>
      ))}
    </>
  );
}

export async function LegalDocument({ doc }: { doc: "privacy" | "terms" }) {
  const t = await getTranslations("Legal");
  const data = (await getMessages()).Legal[doc] as LegalDoc;

  return (
    <>
      <Section tone="console" space="none">
        <Container className="pt-32 pb-14 md:pt-40 md:pb-20">
          <Breadcrumbs
            items={[{ name: data.title, path: doc === "privacy" ? "/privacy-policy" : "/terms-of-service" }]}
            className="mb-8"
          />
          <h1 className="headline text-[clamp(2.8rem,7vw,6rem)]">{data.title}</h1>
          <p className="label mt-6 text-accent-text">{t("effective", { date: data.effectiveDate })}</p>
        </Container>
      </Section>

      <Section tone="alu" space="md">
        <Container className="grid gap-12 lg:grid-cols-[16rem_1fr] xl:grid-cols-[18rem_1fr]">
          <nav aria-label={t("onThisPage")} className="lg:sticky lg:top-28 lg:self-start">
            <p className="label text-muted-foreground">{t("onThisPage")}</p>
            <ol className="mt-4 space-y-2 border-l border-border">
              {data.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="-ml-px block border-l border-transparent py-0.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-gold-800 hover:text-night"
                  >
                    <span className="mono-data mr-2 text-accent-text">{section.number.padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="max-w-3xl">
            <Blocks blocks={data.intro} />
            {data.sections.map((section) => (
              <section key={section.id} id={section.id} className="mt-14 border-t border-border pt-10 first:mt-10">
                <h2 className="headline text-3xl md:text-4xl">
                  <span className="mono-data mr-3 align-middle text-accent-text">{section.number.padStart(2, "0")}</span>
                  {section.title}
                </h2>
                <Blocks blocks={section.blocks} />
              </section>
            ))}
          </article>
        </Container>
      </Section>
    </>
  );
}
