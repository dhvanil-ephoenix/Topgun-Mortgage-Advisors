import { cn } from "@/lib/utils";

/** deep: cinematic bay · console: raised dark panel · alu: light aluminum panel. */
type Tone = "deep" | "console" | "alu";

const tones: Record<Tone, string> = {
  deep: "bg-night text-bone",
  console: "tone-console bg-gunmetal-900 text-bone",
  alu: "tone-alu bg-alu text-ink",
};

interface SectionProps extends React.ComponentPropsWithoutRef<"section"> {
  tone?: Tone;
  /** Vertical rhythm. `none` for full-bleed components that size themselves. */
  space?: "none" | "sm" | "md" | "lg";
}

const spacing = {
  none: "",
  sm: "py-14 md:py-20",
  md: "py-20 md:py-28",
  lg: "py-24 md:py-36",
};

/** Every page section goes through here, so tone and rhythm stay consistent. */
export function Section({
  tone = "deep",
  space = "md",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("relative isolate", tones[tone], spacing[space], className)}
      {...props}
    >
      {children}
    </section>
  );
}

export function Container({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return <div className={cn("container-site", className)} {...props} />;
}
