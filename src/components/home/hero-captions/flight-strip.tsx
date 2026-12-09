"use client";

import { cn } from "@/lib/utils";
import type { CaptionProps } from "./types";

/**
 * An air-traffic-control flight progress strip under the machine. Each slot is
 * a step; the active one opens up and its text drops in like a split-flap.
 * Heights are fixed (and text clamped) so the strip never jumps between steps.
 * Desktop only (1024px and up): phones and tablets show the machine alone.
 * Between 1024 and 1279px the strip is narrow, so idle slots show only their
 * code and the active slot gets more room.
 */
export function FlightStrip({ copy, captions, steps, active, index, onSelect }: CaptionProps) {
  const station = copy.stations[active];

  return (
    <div className="hidden lg:absolute lg:inset-x-8 lg:bottom-8 lg:block">
      <ol aria-label={copy.step} className="raised flex h-[8.75rem] overflow-hidden rounded-[var(--radius-card)] p-1.5">
        {steps.map((step, i) => {
          const on = step === active;
          return (
            <li
              key={step}
              className={cn(
                "h-full min-w-0 basis-0 transition-[flex-grow] duration-[var(--duration-base)] ease-[var(--ease-flight)]",
                on ? "grow-[4] lg:grow-[6] xl:grow-[4]" : "grow",
              )}
            >
              <button
                type="button"
                onClick={() => onSelect(step)}
                aria-current={on ? "step" : undefined}
                aria-label={copy.stations[step].name}
                className={cn(
                  "flex h-full w-full flex-col items-start gap-1 overflow-hidden rounded-[calc(var(--radius-card)-0.4rem)] px-3 py-3 text-left transition-shadow outline-none focus-visible:outline-2 focus-visible:outline-gold-500",
                  on ? "pressed" : "hover:text-accent-text",
                  i < index && !on && "text-muted-foreground",
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="mono-data text-accent-text">{captions.codes[step]}</span>
                  <span className={cn("size-1.5 shrink-0 rounded-full", i <= index ? "bg-gold-500" : "well")} />
                </span>
                {on ? (
                  <span key={step} className="block w-full min-w-0 [animation:flap_0.45s_var(--ease-flight)] [transform-origin:top]">
                    <span className="headline block truncate text-xl">{station.name}</span>
                    <span className="mt-1 line-clamp-2 text-sm leading-snug text-muted-foreground">
                      {station.desc}
                    </span>
                  </span>
                ) : (
                  <span className="mono-data hidden truncate text-[0.7rem] text-muted-foreground xl:block">
                    {captions.timing[step]}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
