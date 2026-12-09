import type { MetadataRoute } from "next";
import { crew } from "@/content/crew";
import { media } from "@/content/media";
import { categories } from "@/content/programs";
import { site } from "@/content/site";
import { requestOrigin } from "@/lib/origin";
import { OG_IMAGE } from "@/lib/metadata";

// Every public page, on the host the sitemap is requested on, with the date
// its content last changed (site.contentUpdated, not the build time) and the
// images that appear on it (an image sitemap). English is the unprefixed
// default locale; add `alternates.languages` when more locales ship.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await requestOrigin();
  const lastModified = new Date(site.contentUpdated);
  const abs = (path: string) => `${origin}${path}`;

  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; images?: string[] }[] = [
    {
      path: "/",
      priority: 1,
      changeFrequency: "weekly",
      images: [media.machinePoster.src, OG_IMAGE.url, ...crew.map((m) => m.image)],
    },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly", images: [media.solutionsHero.src] },
    ...categories.map((c) => ({ path: `/solutions/${c}`, priority: 0.8, changeFrequency: "monthly" as const })),
    {
      path: "/va-home-loans",
      priority: 0.9,
      changeFrequency: "monthly",
      images: [media.vaHero.src, ...crew.filter((m) => m.militarySpecialist).map((m) => m.image)],
    },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" },
  ];

  return pages.map(({ path, priority, changeFrequency, images }) => ({
    url: path === "/" ? `${origin}/` : abs(path),
    lastModified,
    changeFrequency,
    priority,
    ...(images ? { images: images.map(abs) } : {}),
  }));
}
