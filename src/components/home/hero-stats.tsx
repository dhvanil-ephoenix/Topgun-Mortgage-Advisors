import { cn } from "@/lib/utils";

export interface HeroStat {
  value: string;
  label: string;
}

/** A small gold indicator lamp, as on the loan finder's toggles. */
function Lamp() {
  return <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-gold-500 shadow-[0_0_8px_var(--color-gold-500)]" />;
}

/** Where each readout is pinned around the machine (desktop). */
const tagSpots = ["left-[4%] top-[17%]", "right-[5%] top-[13%]", "left-[1%] bottom-[33%]", "right-[3%] bottom-[37%]"];

/**
 * The mission stats as raised callout tags pinned around the 3D machine,
 * like instrument readouts on the platform. Desktop only (1024px and up).
 */
export function MachineReadouts({ stats, label }: { stats: HeroStat[]; label: string }) {
  return (
    <dl aria-label={label} className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={cn("raised-soft absolute flex flex-row-reverse items-center gap-3 rounded-full py-2 pr-4 pl-3", tagSpots[i])}
        >
          <dt className="max-w-[9rem] text-xs leading-tight text-muted-foreground">{stat.label}</dt>
          <dd className="font-display text-xl font-bold tracking-tight text-accent-text [font-stretch:85%]">{stat.value}</dd>
          <Lamp />
        </div>
      ))}
    </dl>
  );
}

/** Phones and tablets: the same stats in one raised gauge bar under the buttons. */
export function GaugeRow({ stats, label, className }: { stats: HeroStat[]; label: string; className?: string }) {
  return (
    <dl
      aria-label={label}
      className={cn("raised grid grid-cols-2 gap-1.5 rounded-[var(--radius-card)] p-1.5 sm:grid-cols-4", className)}
    >
      {stats.map((stat) => (
        // `dt` comes first in the markup but shows under the value; values stay top-aligned
        // across the row even when a label wraps to two lines.
        <div key={stat.label} className="flex flex-col gap-1 px-3.5 py-3">
          <dt className="order-last text-xs leading-snug text-muted-foreground">{stat.label}</dt>
          <dd className="font-display text-2xl font-bold tracking-tight text-accent-text [font-stretch:85%]">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
