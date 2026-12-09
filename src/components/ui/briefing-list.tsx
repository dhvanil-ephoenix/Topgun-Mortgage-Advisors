// The "launch schedule" rows from the 21st.dev SmoothScrollHero, reworked into
// molded briefing cards: title, a short meta line, body, and tag chips. Number
// the rows only when they are a real sequence.

import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface BriefingItem {
  id: string;
  title: string;
  /** One short fact, e.g. "18 programs". */
  meta?: string;
  body?: string;
  tags?: string[];
  icon?: React.ReactNode;
  href?: string;
  /** Indents a sub-item under its parent. */
  nested?: boolean;
}

export function BriefingList({
  items,
  className,
  numbered = false,
  split = false,
}: {
  items: BriefingItem[];
  className?: string;
  numbered?: boolean;
  /** Wide screens: title on the left, body and tags on the right, so long lists fill the width. */
  split?: boolean;
}) {
  return (
    <ol className={cn("grid gap-5", className)}>
      {items.map((item, i) => {
        const content = (
          <>
            <div className={cn("flex min-w-0 gap-5 md:gap-7", split && "flex-1")}>
              {numbered && (
                <span className="mono-data shrink-0 pt-2 text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              )}
              {item.icon && (
                <span className="well grid size-12 shrink-0 place-items-center rounded-[var(--radius-control)] text-accent-text">
                  {item.icon}
                </span>
              )}
              <div
                className={cn(
                  "min-w-0",
                  split && "flex-1 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-x-12",
                )}
              >
                <div>
                  <p className="headline text-[clamp(1.5rem,3vw,2.4rem)] transition-colors group-hover:text-accent-text">
                    {item.title}
                  </p>
                  {item.meta && <p className="label mt-2 text-muted-foreground">{item.meta}</p>}
                </div>
                <div>
                  {item.body && (
                    <p className={cn("mt-3 max-w-2xl leading-relaxed text-muted-foreground", split && "lg:mt-1")}>
                      {item.body}
                    </p>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li key={tag} className="label rounded-full px-3 py-1 text-[0.8rem] text-muted-foreground well">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
            {item.href && (
              <ArrowUpRight
                aria-hidden
                className="size-6 shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            )}
          </>
        );

        const card = cn(
          "group flex items-start justify-between gap-6 rounded-[var(--radius-card)] p-6 md:p-8",
          item.nested ? "well ml-6 md:ml-12" : "raised-soft",
          item.href && "transition-shadow active:pressed",
        );

        return (
          <li key={item.id}>
            {item.href ? (
              <Link href={item.href} className={card}>
                {content}
              </Link>
            ) : (
              <div className={card}>{content}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
