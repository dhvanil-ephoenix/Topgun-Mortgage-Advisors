# Image & media credits

Every image and video on the site is stored locally in `/public` (nothing is hotlinked). Slots are defined in `src/content/media.ts`.

## Stock photos: Unsplash (free "Unsplash License" only)

Every photo below is **"Free to use under the Unsplash License"** (not Unsplash+), verified on its Unsplash page on **2026-10-16**. The Unsplash License allows free commercial use, with no attribution required (credit is listed here anyway).

Selection rules: no identifiable faces in prominent positions (Unsplash has no model releases), no visible brands or trademarks, no military insignia.

| Slot (`media.ts`) | File | Used in | Photographer | Unsplash page |
|---|---|---|---|---|
| `missionCenter` | `images/photos/mission-center.webp` | Home › Our Mission reveal (rotated 180°) | Jakub Żerdzicki | https://unsplash.com/photos/RVk8EwpRwNs |
| `missionA` | `images/photos/mission-a.webp` | Home › Mission parallax | Jakub Żerdzicki | https://unsplash.com/photos/QI6NLgN5XnM |
| `missionB` | `images/photos/mission-b.webp` | Home › Mission parallax | Kelly Sikkema | https://unsplash.com/photos/xoU52jUVUXA |
| `missionC` | `images/photos/mission-c.webp` | Home › Mission parallax | Jakub Żerdzicki | https://unsplash.com/photos/ZZdsJmzuerA |
| `missionD` | `images/photos/mission-d.webp` | Home › Mission parallax | Scott Graham | https://unsplash.com/photos/OQMZwNd3ThU |
| `processKeys` | `images/photos/process-keys.webp` | Home › Our Process | Filip Szalbot | https://unsplash.com/photos/a-bunch-of-keys-sitting-on-top-of-a-wooden-table-PxiAc1aElFQ |
| `vaHero` | `images/photos/va-hero.webp` | VA page hero, home VA band | Emilie | https://unsplash.com/photos/an-american-flag-hanging-from-the-side-of-a-house-1Qc9ZTnmQOw |
| `solutionsHero` | `images/photos/solutions-hero.webp` | Solutions hub hero | FilterGrade | https://unsplash.com/photos/suburban-street-with-houses-and-palms-4T4AcGJvARQ |

To add or replace a photo: search unsplash.com with the **License: Free** filter, confirm the page says "Free to use under the Unsplash License", download it into `public/images/photos/`, update `src/content/media.ts`, and add a row here.

## Client-supplied (from the live site)

| File | Source | Note |
|---|---|---|
| `images/brand/logo.png` | Live site logo | The source of the SVG logo (below). Still used for the schema.org logo. An official vector from the client would replace the trace. |
| `images/crew/*.webp` | Live site headshots | Normalized by `scripts/prepare-assets.mjs`. |
| `images/brand/crew-strip.webp` | Crop of the live site's team flyer | |
| `media/flight.mp4`, `flight.webm`, `flight-poster.jpg` | Live site background video, compressed (41 MB → 1.6 MB) | **Provenance unknown.** The client should confirm they hold the rights (it may be stock or AI-generated). |
| `src/app/icon.png`, `apple-icon.png` | Live site favicon (jet silhouette), recolored | |

## Generated

| File | Source |
|---|---|
| `images/brand/machine-poster.webp` | A still of the site's own 3D hero scene (transparent background). |
| `og/tgma-og.png` | Social share card (Open Graph and Twitter) for every page: the vector logo on white, by `node scripts/make-og.mjs`. |
| `src/components/site/logo/paths.ts` | Vector logo traced from `images/brand/logo.png` by `node scripts/trace-logo.mjs` (potrace, dev-only). Rerun the script if the PNG changes. |
