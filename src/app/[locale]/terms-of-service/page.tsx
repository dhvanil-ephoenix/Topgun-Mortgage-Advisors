import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { LegalDocument } from "@/components/legal/legal-document";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Legal.terms");
  return pageMetadata({ title: t("title"), description: t("metaDescription"), path: "/terms-of-service" });
}

export default function Page() {
  return <LegalDocument doc="terms" />;
}
