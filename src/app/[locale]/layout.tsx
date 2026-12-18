import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { site, type Locale } from "@/lib/site";
import { htmlLang, isLocale } from "@/i18n/routing";
import { getDictionary } from "@/i18n/index";
import "../globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/structured-data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} — ${site.slogan}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.tagline,
  applicationName: site.shortName,
  openGraph: {
    type: "website",
    siteName: site.shortName,
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: site.url,
    title: `${site.shortName} — ${site.slogan}`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b2e22",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

/**
 * Root layout. There is no `app/layout.tsx` above this: the `[locale]` segment
 * IS the root, so `<html lang>` is always the visitor's language rather than a
 * hard-coded `en` that has to be patched up in a nested layout.
 */
export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  return (
    <html lang={htmlLang[typedLocale]}>
      <body>
        <a href="#main" className="skip-link">
          {dict.nav.skipToContent}
        </a>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <ScrollProgress />
        <Nav locale={typedLocale} dict={dict} />
        <main id="main">{children}</main>
        <Footer locale={typedLocale} dict={dict} />
      </body>
    </html>
  );
}
