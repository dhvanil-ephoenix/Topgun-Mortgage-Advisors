import { cn } from "@/lib/utils";

/**
 * A short sentence-case kicker. Use it only when it adds information the
 * headline doesn't carry (e.g. the NMLS number in the hero), never as a
 * decorative label above every section.
 */
export function Eyebrow({
  children,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "span";
}) {
  return <Tag className={cn("label text-accent-text", className)}>{children}</Tag>;
}
