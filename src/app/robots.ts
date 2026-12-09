import type { MetadataRoute } from "next";
import { requestOrigin } from "@/lib/origin";

// Pre-launch: every crawler is kept out. At launch, switch `disallow: "/"`
// back to `allow: "/"` so the site can be indexed.
export default async function robots(): Promise<MetadataRoute.Robots> {
  return {
    rules: { userAgent: "*", disallow: "/" },
    sitemap: `${await requestOrigin()}/sitemap.xml`,
  };
}
