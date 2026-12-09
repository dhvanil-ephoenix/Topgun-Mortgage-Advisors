"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { categories, programsByCategory } from "@/content/programs";
import { crew } from "@/content/crew";
import { cn } from "@/lib/utils";
import { CrossIcon, navItems, useHref, useMenu, useScrolled } from "./shared";

/**
 * Instrument-panel drop-down. "Menu" unrolls a floating panel from under the
 * bar: sections, the three loan categories with program counts, and a "talk to
 * a Wingman" column. The page stays visible (dimmed) below and keeps its
 * scrollbar, so nothing shifts.
 */
export function DropdownHeader() {
  const t = useTranslations("Nav");
  const tBrand = useTranslations("Brand");
  const tContact = useTranslations("Contact");
  const tCat = useTranslations("Categories");
  const tCommon = useTranslations("Common");
  const toHref = useHref();
  const scrolled = useScrolled();
  const menu = useMenu({ lockScroll: false });
  const faces = crew.slice(0, 4);
  const open = menu.open;

  /** Staggered rise for panel content: `step` sets the delay. */
  const rise = (step: number) => ({
    className: cn(
      "transition-[opacity,transform] duration-500 ease-[var(--ease-flight)]",
      open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
    ),
    style: { transitionDelay: open ? `${140 + step * 45}ms` : "0ms" },
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "relative z-20 transition-[background-color,box-shadow] duration-[var(--duration-base)]",
          scrolled || open ? "bg-night shadow-[0_8px_24px_-12px_#cfd3d9]" : "bg-transparent",
        )}
      >
        <div className="container-site flex h-16 items-center justify-between gap-6 md:h-20">
          <Link href="/" aria-label={t("home")} onClick={menu.close}>
            <Logo alt={tBrand("logoAlt")} data-logo-target className="w-[150px] md:w-[190px]" />
          </Link>
          <div className="flex items-center gap-2 md:gap-4">
            <a href={tContact("phoneHref")} className="mono-data hidden items-center gap-2 text-ink/75 hover:text-accent-text md:flex">
              <Phone className="size-3.5" aria-hidden />
              {tContact("phoneDisplay")}
            </a>
            <Button asChild variant="primary" size="md" className="hidden sm:inline-flex">
              <Link href={toHref("/#apply-online")} onClick={menu.close}>
                {t("apply")}
              </Link>
            </Button>
            <button
              ref={menu.triggerRef}
              type="button"
              onClick={menu.toggle}
              aria-expanded={open}
              aria-controls="panel-menu"
              className={cn(
                "label flex h-10 items-center gap-3 rounded-[var(--radius-control)] px-4 transition-[box-shadow,color] outline-none focus-visible:outline-2 focus-visible:outline-gold-500",
                open ? "pressed text-accent-text" : "raised text-ink",
              )}
            >
              {open ? t("close") : t("menuTitle")}
              <CrossIcon open={open} />
            </button>
          </div>
        </div>
      </div>

      {/* Dimmed, blurred page behind the panel; click to close. */}
      <div
        aria-hidden
        onClick={menu.close}
        className={cn(
          "fixed inset-0 z-0 bg-ink/35 backdrop-blur-[3px] transition-opacity duration-500",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* The panel: a floating card that unrolls downward from the bar. */}
      <div className="pointer-events-none absolute inset-x-0 top-full z-10 pt-3">
        <div className="container-site">
          <div
            id="panel-menu"
            aria-hidden={!open}
            data-lenis-prevent
            className={cn(
              "tone-console raised-soft max-h-[calc(100svh-6rem)] overflow-y-auto rounded-[var(--radius-card)] border-t-2 border-gold-500 bg-gunmetal-900 transition-[clip-path,opacity] duration-500 ease-[var(--ease-flight)]",
              open ? "pointer-events-auto opacity-100" : "opacity-0",
            )}
            style={{
              clipPath: open
                ? "inset(0 0 0 0 round var(--radius-card))"
                : "inset(0 0 100% 0 round var(--radius-card))",
            }}
          >
            <div className="grid gap-10 p-6 md:grid-cols-[1.2fr_1fr_1fr] md:p-10">
              {/* Phones: the two main actions first, no scrolling needed. */}
              <div className={cn(rise(0).className, "grid grid-cols-2 gap-3 md:hidden")} style={rise(0).style}>
                <Button asChild variant="primary" size="md">
                  <Link href={toHref("/#apply-online")} onClick={menu.close} tabIndex={open ? 0 : -1}>
                    {t("apply")}
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="md">
                  <a href={tContact("phoneHref")} tabIndex={open ? 0 : -1}>
                    <Phone aria-hidden />
                    {t("callShort")}
                  </a>
                </Button>
              </div>
              <nav aria-label={t("label")}>
                <p {...rise(0)} className={cn(rise(0).className, "label text-muted-foreground")}>
                  {t("sections")}
                </p>
                <ul className="mt-3 space-y-1">
                  {navItems.map(({ key, href }, i) => {
                    const r = rise(i + 1);
                    return (
                      <li key={key} className={r.className} style={r.style}>
                        <Link
                          href={toHref(href)}
                          onClick={menu.close}
                          tabIndex={open ? 0 : -1}
                          className="group flex items-center gap-3 py-1"
                        >
                          <span className="headline text-[clamp(2rem,4vw,2.75rem)] text-ink transition-colors group-hover:text-accent-text">
                            {t(key)}
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            className="size-5 -translate-x-2 text-accent-text opacity-0 transition-[opacity,transform] group-hover:translate-x-0 group-hover:opacity-100"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className={cn(rise(3).className, "flex h-full flex-col")} style={rise(3).style}>
                <p className="label text-muted-foreground">{t("solutionsTitle")}</p>
                <ul className="mt-4 flex flex-1 flex-col gap-3">
                  {categories.map((c) => (
                    <li key={c} className="flex-1">
                      <Link
                        href={`/solutions/${c}`}
                        onClick={menu.close}
                        tabIndex={open ? 0 : -1}
                        className="raised group flex h-full flex-col justify-center rounded-[var(--radius-control)] px-5 py-4 transition-shadow active:pressed"
                      >
                        <span className="font-display block text-lg font-bold text-ink group-hover:text-accent-text">
                          {tCat(`${c}.title`)}
                        </span>
                        <span className="label text-accent-text">
                          {tCommon("programs", { count: programsByCategory(c).filter((p) => !p.parent).length })}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={cn(rise(5).className, "hidden h-full md:block")} style={rise(5).style}>
                <div className="well flex h-full flex-col rounded-[var(--radius-card)] p-6">
                  <div className="flex -space-x-3">
                    {faces.map((m) => (
                      <Image
                        key={m.id}
                        src={m.image}
                        alt=""
                        width={48}
                        height={60}
                        className="size-12 rounded-full object-cover object-top ring-2 ring-gunmetal-900"
                      />
                    ))}
                  </div>
                  <p className="font-display mt-4 text-xl font-bold text-ink">{t("talkTitle")}</p>
                  <a
                    href={tContact("phoneHref")}
                    tabIndex={open ? 0 : -1}
                    className="headline mt-3 block text-3xl text-ink hover:text-accent-text"
                  >
                    {tContact("phoneDisplay")}
                  </a>
                  <p className="mt-1 mb-5 text-sm text-muted-foreground">
                    {tContact("hoursWeek")}, {tContact("hoursTime")}
                  </p>
                  <Button asChild variant="primary" size="md" className="mt-auto w-full">
                    <Link href={toHref("/#apply-online")} onClick={menu.close} tabIndex={open ? 0 : -1}>
                      {t("apply")}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
