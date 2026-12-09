import { headers } from "next/headers";

/**
 * The origin (scheme + host) of the current request, so absolute URLs (share
 * images, canonicals, sitemap, schema) follow whichever host serves the site:
 * localhost, a preview deploy or production. Behind a proxy or CDN, the
 * forwarded host and protocol win. Malformed hosts are ignored.
 *
 * Reading headers defers the caller to request time (see RequestTimeMarker in
 * the root layout).
 */
export async function requestOrigin(): Promise<string> {
  const h = await headers();
  const first = (value: string | null) => (value ?? "").split(",")[0].trim();
  const host = first(h.get("x-forwarded-host")) || first(h.get("host"));
  if (!/^[a-z0-9.-]+(:\d{1,5})?$/i.test(host)) return "http://localhost";
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:|$)/i.test(host);
  const proto = first(h.get("x-forwarded-proto")) || (local ? "http" : "https");
  return `${proto === "http" ? "http" : "https"}://${host}`;
}
