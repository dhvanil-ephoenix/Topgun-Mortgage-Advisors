# Topgun Mortgage Advisors

Marketing site built with Next.js 16 (App Router, Turbopack, Cache Components).

| Concern        | Library                                         |
| -------------- | ----------------------------------------------- |
| Styling        | [Tailwind CSS v4](https://tailwindcss.com)      |
| Icons          | [Lucide](https://lucide.dev) (`lucide-react`)   |
| Smooth scroll  | [Lenis](https://lenis.darkroom.engineering)     |
| i18n           | [next-intl](https://next-intl.dev)              |

> **Redesign reference:** the full content of the current live site (copy, team, loan programs,
> legal pages, brand assets) is saved in [`docs/current-site/`](docs/current-site/README.md).

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Project structure

```
messages/
  en.json                     # all UI copy, keyed by namespace
src/
  app/
    globals.css               # Tailwind entry + theme tokens
    [locale]/
      layout.tsx              # root layout (<html lang>, providers, metadata)
      page.tsx                # home page
      not-found.tsx           # localized 404
      [...rest]/page.tsx      # routes unknown paths to not-found
  components/providers/
    smooth-scroll.tsx         # Lenis (disabled for prefers-reduced-motion)
  i18n/
    routing.ts                # supported locales + default locale
    request.ts                # loads messages for the active locale
    navigation.ts             # locale-aware Link / useRouter / redirect
  proxy.ts                    # locale detection & redirects
  global.d.ts                 # type-safe message keys
```

## Internationalization

English is the only locale today. It is the default, so URLs have no prefix (`/`, `/about`).

**Rules to keep the site translation-ready:**

- Never hard-code user-facing text. Add it to `messages/en.json` and read it with
  `getTranslations("Namespace")` (Server Components) or `useTranslations("Namespace")`.
- Import `Link`, `useRouter`, `usePathname` and `redirect` from `@/i18n/navigation`,
  not from `next/link` / `next/navigation`.
- Message keys are type-checked against `en.json`, so typos fail the build.

**Adding a language (e.g. Spanish):**

1. Add the locale in `src/i18n/routing.ts`: `locales: ["en", "es"]`.
2. Copy `messages/en.json` to `messages/es.json` and translate the values.
3. Done. Spanish pages are served at `/es/...`, English stays unprefixed.
   Add a language switcher when there is more than one locale.

## Icons

```tsx
import { Phone } from "lucide-react";

<Phone className="size-5" aria-hidden />
```

Browse the set at <https://lucide.dev/icons>. Imports are tree-shaken per icon.

## Smooth scrolling

Lenis runs page-wide from `[locale]/layout.tsx`, and in-page `#anchor` links scroll smoothly.
Control it from any Client Component:

```tsx
"use client";
import { useLenis } from "lenis/react";

const lenis = useLenis();
lenis?.scrollTo("#contact", { offset: -80 });
```

Add `data-lenis-prevent` to any element with its own scroll area (modals, dropdowns)
so it scrolls natively.

## Photo credits

Stock photography is from [Unsplash](https://unsplash.com), used under the
[Unsplash License](https://unsplash.com/license) (free for commercial use; no
on-site attribution required). With thanks to the photographers:

- Jakub Żerdzicki
- Kelly Sikkema
- Scott Graham
- Filip Szalbot
- Emilie
- FilterGrade

Files live in `public/images/photos/`; the per-image list (source links, where
each is used) is in [`docs/image-credits.md`](docs/image-credits.md).
Team photos, the logo and the background video are supplied by the client.
