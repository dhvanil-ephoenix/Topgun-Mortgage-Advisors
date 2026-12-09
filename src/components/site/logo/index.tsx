import type { ComponentProps } from "react";
import { LOGO_HEIGHT, LOGO_WIDTH } from "./paths";
import { cn } from "@/lib/utils";

/**
 * The Top Gun Mortgage Advisors® logo as vector art. It draws the symbol from
 * <LogoDefs> (rendered once in the root layout), so it is safe in Client
 * Components and costs a few bytes per use.
 */
export function Logo({ alt, className, ...props }: { alt: string } & Omit<ComponentProps<"svg">, "viewBox" | "role">) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
      role="img"
      aria-label={alt}
      className={cn("aspect-[1200/262] h-auto w-[170px] select-none md:w-[220px]", className)}
      {...props}
    >
      <use href="#tgma-logo" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
    </svg>
  );
}
