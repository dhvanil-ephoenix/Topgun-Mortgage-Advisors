import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { connection } from "next/server";
import { locale } from "next/root-params";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/fonts";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { ImageGuard } from "@/components/site/image-guard";
import { LogoDefs } from "@/components/site/logo/logo-defs";
import { Splash } from "@/components/site/splash";
import { pageMetadata } from "@/lib/metadata";
import { requestOrigin } from "@/lib/origin";
import { splashBootScript } from "@/lib/splash";
import "../globals.css";

// Only what client components read via useTranslations is sent to the browser.
// Everything else is rendered on the server and passed down as props.
const CLIENT_NAMESPACES = ["Nav", "Brand", "Contact", "Categories", "Common"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");

  // Home-page defaults; every other page sets its own through pageMetadata().
  return {
    ...(await pageMetadata({ title: t("title"), description: t("description"), path: "/", fullTitle: true })),
    // Absolute URLs (share image, canonicals) use the host this request came in on.
    metadataBase: new URL(await requestOrigin()),
    title: { default: t("title"), template: t("titleTemplate") },
    applicationName: t("siteName"),
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const messages = await getMessages();
  const clientMessages = Object.fromEntries(
    CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]),
  );

  return (
    // The splash boot script sets <html data-splash> before first paint.
    <html lang={await locale()} className={`${fontVariables} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <LogoDefs />
        <Splash />
        <RequestTimeMarker />
        <NextIntlClientProvider messages={clientMessages}>
          <SmoothScroll>
            <ImageGuard />
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

/**
 * Renders nothing. The metadata reads the request host (for absolute URLs), so
 * it resolves at request time; this marker tells Next.js that is intended,
 * while the rest of every page still prerenders into the static shell.
 */
function RequestTimeMarker() {
  return (
    <Suspense>
      <RequestTime />
    </Suspense>
  );
}

async function RequestTime() {
  await connection();
  return null;
}
