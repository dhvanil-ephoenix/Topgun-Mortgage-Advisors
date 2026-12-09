"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, RotateCcw } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { Category, ProgramTag } from "@/content/programs";
import { cn } from "@/lib/utils";

export interface ExplorerProgram {
  id: string;
  category: Category;
  categoryLabel: string;
  tags: ProgramTag[];
  name: string;
  body: string;
  parentName?: string;
  footnote?: boolean;
}

type QuestionId = "goal" | "military" | "income" | "residency" | "property";
type Answers = Partial<Record<QuestionId, string>>;

export interface ExplorerCopy {
  quiz: {
    start: string;
    intro: string;
    progress: string;
    back: string;
    next: string;
    seeResults: string;
    restart: string;
    resultsTitle: Record<"zero" | "one" | "other", string>;
    resultsBody: string;
    resultsEmpty: string;
    showAll: string;
    questions: Record<QuestionId, { title: string; help?: string; options: Record<string, string> }>;
  };
  browseTitle: string;
  browseBody: string;
  filterLabel: string;
  all: string;
  results: Record<"zero" | "one" | "other", string>;
  empty: string;
  clear: string;
  /** "Show all {count} programs" */
  showMore: string;
  subItemOf: string;
  tags: Record<ProgramTag, string>;
  phoneHref: string;
  call: string;
}

/** A cockpit toggle: raised when off, pressed with a lit gold lamp when on. */
function Lamp({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "size-2 shrink-0 rounded-full transition-[background-color,box-shadow]",
        on ? "bg-gold-500 shadow-[0_0_8px_var(--color-gold-500)]" : "well",
      )}
    />
  );
}

const order: QuestionId[] = ["goal", "military", "income", "residency", "property"];

/** Scores programs against the answers. Hard exclusions first, then fit. */
function match(programs: ExplorerProgram[], a: Answers) {
  const goalTag = a.goal as ProgramTag | undefined;
  return programs
    .map((p) => {
      const has = (tag: ProgramTag) => p.tags.includes(tag);
      // Hard exclusions.
      if (has("military") && a.military === "no") return null;
      if (has("commercial") && a.property !== "commercial") return null;
      if (a.property === "commercial" && !has("commercial")) return null;
      if (has("unique-property") && a.property === "standard" && p.id !== "portfolio") return null;
      if (has("investor") && a.goal !== "investor" && !has("buy")) return null;
      if (has("non-citizen") && a.residency === "citizen") return null;
      if (has("non-citizen") && a.residency === "permanent" && p.id !== "permanent-resident") return null;
      if (has("self-employed") && a.income === "w2" && !["asset-utilization"].includes(p.id)) return null;

      let score = 0;
      if (a.property !== "commercial") {
        if (!goalTag || !has(goalTag)) return null;
        score += 3;
      } else score += 3;
      if (a.military === "yes" && has("military")) score += 4;
      if (a.income === "self-employed" && has("self-employed")) score += 2;
      if (a.income === "assets" && ["asset-utilization", "no-income", "dscr-no-ratio"].includes(p.id)) score += 3;
      if (a.residency === "other" && has("non-citizen")) score += 3;
      if (a.residency === "permanent" && p.id === "permanent-resident") score += 3;
      if (a.property === "unique" && has("unique-property")) score += 3;
      if (!p.parentName) score += 0.5;
      return { p, score };
    })
    .filter((x): x is { p: ExplorerProgram; score: number } => x !== null)
    .sort((x, y) => y.score - x.score)
    .map((x) => x.p);
}

const plural = (forms: Record<"zero" | "one" | "other", string>, count: number) =>
  (count === 0 ? forms.zero : count === 1 ? forms.one : forms.other).replace("#", String(count));

export function ProgramExplorer({ programs, copy }: { programs: ExplorerProgram[]; copy: ExplorerCopy }) {
  return (
    <>
      <LoanFinder programs={programs} copy={copy} />
      <ProgramBrowser programs={programs} copy={copy} />
    </>
  );
}

function LoanFinder({ programs, copy }: { programs: ExplorerProgram[]; copy: ExplorerCopy }) {
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<Answers>({});
  const q = copy.quiz;
  const done = step >= order.length;
  const results = useMemo(() => (done ? match(programs, answers) : []), [done, programs, answers]);

  const current = order[step];
  const question = current ? q.questions[current] : null;

  return (
    <section id="loan-finder" className="tone-console bg-gunmetal-900 py-16 text-bone md:py-24">
      <div className="container-site">
        <div className="raised-soft mx-auto max-w-4xl rounded-[var(--radius-card)] p-6 md:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === -1 && (
                <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="mono-data text-accent-text">{q.intro.replace("{total}", String(order.length))}</p>
                    <p className="headline mt-3 text-3xl md:text-4xl">{q.questions.goal.title}</p>
                  </div>
                  <Button variant="primary" size="lg" onClick={() => setStep(0)}>
                    {q.start}
                  </Button>
                </div>
              )}

              {question && current && (
                <fieldset>
                  <div className="mb-3 flex gap-1.5" aria-hidden>
                    {order.map((id, i) => (
                      <span key={id} className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-gold-500" : "well")} />
                    ))}
                  </div>
                  <p className="mono-data text-accent-text">
                    {q.progress.replace("{current}", String(step + 1)).replace("{total}", String(order.length))}
                  </p>
                  <legend className="sr-only">{question.title}</legend>
                  <p aria-hidden className="headline mt-3 text-3xl md:text-5xl">{question.title}</p>
                  {question.help && <p className="mt-2 text-muted-foreground">{question.help}</p>}
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {Object.entries(question.options).map(([value, label]) => {
                      const selected = answers[current] === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [current]: value }));
                            setStep((s) => s + 1);
                          }}
                          className={cn(
                            "flex items-center gap-4 rounded-[var(--radius-control)] px-5 py-4 text-left transition-shadow outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-500",
                            selected ? "pressed text-bone" : "raised hover:text-accent-text active:pressed",
                          )}
                        >
                          <Lamp on={selected} />
                          <span className="font-display text-lg font-semibold">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <Button variant="ghost" size="lg" className="mt-6 px-0 text-muted-foreground" onClick={() => setStep((s) => s - 1)}>
                    {q.back}
                  </Button>
                </fieldset>
              )}

              {done && (
                <div>
                  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                      <p className="headline text-3xl md:text-5xl" role="status">
                        {plural(q.resultsTitle, results.length)}
                      </p>
                      <p className="mt-3 max-w-xl text-muted-foreground">
                        {results.length ? q.resultsBody : q.resultsEmpty}
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => {
                        setAnswers({});
                        setStep(0);
                      }}
                    >
                      <RotateCcw aria-hidden />
                      {q.restart}
                    </Button>
                  </div>
                  {results.length > 0 ? (
                    <ul className="mt-8 grid gap-3 md:grid-cols-2">
                      {results.slice(0, 8).map((p) => (
                        <li key={p.id} className="well rounded-[var(--radius-control)] p-5">
                          <p className="label text-accent-text">{p.categoryLabel}</p>
                          <p className="font-display mt-2 text-xl font-bold">
                            {p.name}
                            {p.footnote && <sup aria-hidden>*</sup>}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Button asChild variant="primary" size="lg" className="mt-8">
                      <a href={copy.phoneHref}>
                        <Phone aria-hidden />
                        {copy.call}
                      </a>
                    </Button>
                  )}
                  <a href="#programs" className="label mt-8 inline-flex items-center gap-2 text-accent-text underline-offset-4 hover:underline">
                    {q.showAll}
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/** Programs shown under "All" before the visitor asks for the full list. */
const PREVIEW_COUNT = 12;

function ProgramBrowser({ programs, copy }: { programs: ExplorerProgram[]; copy: ExplorerCopy }) {
  const [tag, setTag] = useState<ProgramTag | "all">("all");
  const [expanded, setExpanded] = useState(false);
  const visible = tag === "all" ? programs : programs.filter((p) => p.tags.includes(tag));
  // "All" opens with a preview so phones don't face 50+ cards; a filter shows every match.
  const shown = tag === "all" && !expanded ? visible.slice(0, PREVIEW_COUNT) : visible;
  const tags = Object.keys(copy.tags) as ProgramTag[];

  return (
    <section id="programs" className="tone-alu bg-alu py-20 text-ink md:py-28">
      <div className="container-site">
        <div className="max-w-2xl">
          <h2 className="headline text-[clamp(2.4rem,5vw,4rem)]">{copy.browseTitle}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{copy.browseBody}</p>
        </div>

        <div role="group" aria-label={copy.filterLabel} className="mt-10 flex flex-wrap gap-3">
          {(["all", ...tags] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={tag === value}
              onClick={() => setTag(value)}
              className={cn(
                "label inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 transition-shadow outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-800",
                tag === value ? "pressed text-ink" : "raised text-muted-foreground hover:text-ink active:pressed",
              )}
            >
              <Lamp on={tag === value} />
              {value === "all" ? copy.all : copy.tags[value]}
            </button>
          ))}
        </div>

        <p className="label mt-8 text-muted-foreground" aria-live="polite">
          {plural(copy.results, visible.length)}
        </p>

        {visible.length === 0 ? (
          <div className="well mt-6 rounded-[var(--radius-card)] p-8">
            <p>{copy.empty}</p>
            <Button variant="secondary" size="md" className="mt-4" onClick={() => setTag("all")}>
              {copy.clear}
            </Button>
          </div>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.id} className="raised-soft flex flex-col rounded-[var(--radius-card)] p-6">
                <div className="flex items-center justify-between gap-3">
                  <Link href={`/solutions/${p.category}`} className="label text-accent-text hover:underline">
                    {p.categoryLabel}
                  </Link>
                  {p.parentName && (
                    <span className="text-xs text-muted-foreground">
                      {copy.subItemOf.replace("{parent}", p.parentName)}
                    </span>
                  )}
                </div>
                <h3 className="font-display mt-3 text-xl font-bold">
                  {p.name}
                  {p.footnote && <sup aria-hidden>*</sup>}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li key={t} className="well rounded-full px-2.5 py-1 text-[0.8rem] text-muted-foreground">
                      {copy.tags[t]}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
        {shown.length < visible.length && (
          <div className="mt-10 flex justify-center">
            <Button variant="secondary" size="lg" onClick={() => setExpanded(true)}>
              {copy.showMore.replace("{count}", String(visible.length))}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
