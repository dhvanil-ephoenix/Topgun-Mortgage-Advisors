import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/site/logo";
import { EqualHousingIcon } from "@/components/site/equal-housing";
import { CurrentYear } from "@/components/site/current-year";
import { site } from "@/content/site";

export async function Footer() {
  const t = await getTranslations("Footer");
  const tNav = await getTranslations("Nav");
  const tBrand = await getTranslations("Brand");
  const tContact = await getTranslations("Contact");

  const explore = [
    { label: tNav("crew"), href: "/#our-crew" },
    { label: tNav("mission"), href: "/#our-mission" },
    { label: tNav("process"), href: "/#our-process" },
    { label: tNav("va"), href: "/va-home-loans" },
    { label: tNav("apply"), href: "/#apply-online" },
    { label: tNav("contact"), href: "/#contact-us" },
  ];
  const solutions = [
    { label: t("core"), href: "/solutions/core" },
    { label: t("strategic"), href: "/solutions/strategic" },
    { label: t("specialty"), href: "/solutions/specialty" },
    { label: t("allSolutions"), href: "/solutions" },
  ];

  const heading = "label mb-5 text-bone";
  // Phones: each link gets a 40px tap height; the list spacing shrinks to match.
  const link = "inline-flex min-h-10 items-center text-sm text-bone/80 transition-colors hover:text-accent-text md:min-h-0";

  return (
    <footer className="relative border-t border-border bg-night text-bone">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
        <div className="max-w-sm">
          <Logo alt={tBrand("logoAlt")} />
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{t("tagline")}</p>
          <p className="mono-data mt-6 text-accent-text">{tBrand("nmls")}</p>
        </div>

        <nav aria-label={t("explore")}>
          <h2 className={heading}>{t("explore")}</h2>
          <ul className="md:space-y-3">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("solutions")}>
          <h2 className={heading}>{t("solutions")}</h2>
          <ul className="md:space-y-3">
            {solutions.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="not-italic">
          <h2 className={heading}>{t("reachUs")}</h2>
          <ul className="space-y-4 text-sm text-bone/80">
            <li>
              <a href={tContact("phoneHref")} className="-my-2 flex gap-3 py-2 hover:text-accent-text">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                <span>
                  {tContact("phoneDisplay")}
                  <span className="block text-muted-foreground">{tContact("phoneDigits")}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="-my-3 flex gap-3 py-3 break-all hover:text-accent-text">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                {tContact("email")}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
              <span>
                {tContact("hq")}
                <br />
                {tContact("street")}
                <br />
                {tContact("city")}
              </span>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-border">
        <div className="container-site grid gap-6 py-10 text-xs leading-relaxed text-muted-foreground lg:grid-cols-[auto_1fr] lg:gap-10">
          <div className="flex items-center gap-3 text-bone/80">
            <EqualHousingIcon className="size-10" />
            <span className="label max-w-[9rem] leading-snug">{t("eho")}</span>
          </div>
          <div className="space-y-3">
            <p>{t("disclaimer")}</p>
            <p>{t("legalDisclaimer")}</p>
            <p>{t("newYork")}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{t.rich("copyright", { year: () => <CurrentYear /> })}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-flex [&_a]:min-h-10 [&_a]:items-center md:[&_a]:min-h-0">
            <li>
              <Link href="/privacy-policy" className="hover:text-accent-text">
                {t("privacy")}
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-accent-text">
                {t("terms")}
              </Link>
            </li>
            <li>
              <a
                href={site.nmlsAccessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-accent-text"
              >
                {t("nmlsAccess")}
                <ArrowUpRight className="size-3" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
