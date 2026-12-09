import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { OriginJsonLd } from "@/components/site/json-ld";
import { breadcrumbList, type Crumb } from "@/lib/schema";
import { cn } from "@/lib/utils";

/**
 * Home › … › current page, above an inner page's H1. The visible trail helps
 * people orient; the matching `BreadcrumbList` JSON-LD lets search engines
 * show the trail in results. Pass the crumbs after Home; the last one is the
 * current page.
 */
export async function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const t = await getTranslations("Breadcrumbs");
  const crumbs: Crumb[] = [{ name: t("home"), path: "/" }, ...items];

  return (
    <>
      <nav aria-label={t("label")} className={cn("label text-muted-foreground", className)}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {crumbs.map((crumb, i) => {
            const current = i === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-2">
                {i > 0 && <ChevronRight aria-hidden className="size-3.5 shrink-0 text-gold-500" />}
                {current ? (
                  <span aria-current="page" className="text-ink">
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.path} className="-my-2 py-2 transition-colors hover:text-accent-text">
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <Suspense>
        <OriginJsonLd graph={(origin) => [breadcrumbList(origin, crumbs)]} />
      </Suspense>
    </>
  );
}
