import type { routing } from "@/i18n/routing";
import type common from "../messages/en/common.json";
import type home from "../messages/en/home.json";
import type solutions from "../messages/en/solutions.json";
import type crew from "../messages/en/crew.json";
import type va from "../messages/en/va.json";
import type legal from "../messages/en/legal.json";

// Makes locales and message keys type-safe across the app.
// `messages/en/*.json` is the source of truth; other locales must match its shape.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof common &
      typeof home &
      typeof solutions &
      typeof crew &
      typeof va &
      typeof legal;
  }
}
