import { requestOrigin } from "@/lib/origin";
import type { SchemaNode } from "@/lib/schema";

/** Renders schema.org nodes as one JSON-LD `@graph`. */
export function JsonLd({ graph }: { graph: SchemaNode[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * JSON-LD whose absolute URLs use the current request host. It reads request
 * headers, so render it inside <Suspense>; the rest of the page still
 * prerenders.
 */
export async function OriginJsonLd({ graph }: { graph: (origin: string) => SchemaNode[] }) {
  return <JsonLd graph={graph(await requestOrigin())} />;
}
