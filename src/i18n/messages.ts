import type { Locale } from "next-intl";

// Messages are split by namespace (messages/<locale>/*.json) so translators can
// work file by file. Every locale must ship the same set of files.
const namespaces = ["common", "home", "solutions", "crew", "va", "legal"] as const;

export async function loadMessages(locale: Locale) {
  const parts = await Promise.all(
    namespaces.map(
      async (ns) => (await import(`../../messages/${locale}/${ns}.json`)).default,
    ),
  );
  return Object.assign({}, ...parts);
}
