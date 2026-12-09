import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Every image is self-hosted in /public; nothing is hotlinked.
    formats: ["image/avif", "image/webp"],
    // 90 is used for large photography (hero/backdrop images that scale up).
    qualities: [75, 90],
  },
  // Keep links to the old GoHighLevel site working.
  async redirects() {
    return [
      { source: "/core-financial-solutions", destination: "/solutions/core", permanent: true },
      { source: "/strategic-financial-solutions", destination: "/solutions/strategic", permanent: true },
      { source: "/specialty-financial-solutions", destination: "/solutions/specialty", permanent: true },
      { source: "/p", destination: "/privacy-policy", permanent: true },
      { source: "/tos", destination: "/terms-of-service", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Picks up `src/i18n/request.ts` automatically.
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);

