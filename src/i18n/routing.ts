import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // To add a language: append it here and create `messages/<locale>.json`.
  locales: ["en"],
  defaultLocale: "en",
  // The default locale has no URL prefix (`/about`); others will (`/es/about`).
  localePrefix: "as-needed",
});
