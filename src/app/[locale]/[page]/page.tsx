import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, ROUTES, routeKeyFromSegment, type Locale, type PageRouteKey, pageRouteKeys } from "@/i18n/routing";
import { getDictionary } from "@/i18n/index";
import { AboutPage } from "@/components/pages/about-page";
import { ProductsPage } from "@/components/pages/products-page";
import { IndustriesPage } from "@/components/pages/industries-page";
import { ServicesPage } from "@/components/pages/services-page";
import { QualityPage } from "@/components/pages/quality-page";
import { PartnershipsPage } from "@/components/pages/partnerships-page";
import { ContactPage } from "@/components/pages/contact-page";
import { QuotePage } from "@/components/pages/quote-page";
import { site } from "@/lib/site";

/**
 * One dynamic segment serves all eight inner pages in both locales.
 *
 * French URLs are not translations of English ones (`/fr/a-propos` vs
 * `/en/about`), so instead of duplicating a directory tree per locale the
 * segment is resolved through ROUTES. An unknown segment is a 404.
 */

export function generateStaticParams() {
  const params: { locale: string; page: string }[] = [];
  for (const locale of ["en", "fr"] as const) {
    for (const key of pageRouteKeys) {
      params.push({ locale, page: ROUTES[key][locale] });
    }
  }
  return params;
}

// Public pages pick up catalogue edits from the database within a minute.
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; page: string }>;
}): Promise<Metadata> {
  const { locale, page } = await params;
  if (!isLocale(locale)) return {};
  const key = routeKeyFromSegment(locale, page);
  if (!key || !(pageRouteKeys as readonly string[]).includes(key)) return {};
  const dict = getDictionary(locale);
  const section = dict[key as PageRouteKey];
  const base = `https://${site.domain}`;
  const enPath = `/${locale}/${ROUTES[key][locale]}`;
  const other: Locale = locale === "en" ? "fr" : "en";
  return {
    title: section.title,
    description: section.lead,
    alternates: {
      canonical: enPath,
      languages: {
        en: `${base}/en/${ROUTES[key].en}`,
        fr: `${base}/fr/${ROUTES[key].fr}`,
      },
    },
    openGraph: {
      title: `${section.title} | ${site.shortName}`,
      description: section.lead,
      url: `${base}${enPath}`,
      locale: locale === "en" ? "en_US" : "fr_FR",
      alternateLocale: other === "en" ? "en_US" : "fr_FR",
    },
  };
}

export default async function InnerPage({
  params,
}: {
  params: Promise<{ locale: string; page: string }>;
}) {
  const { locale, page } = await params;
  if (!isLocale(locale)) notFound();
  const key = routeKeyFromSegment(locale, page);
  if (!key || !(pageRouteKeys as readonly string[]).includes(key)) notFound();

  const typedLocale: Locale = locale;
  const dict = getDictionary(typedLocale);

  switch (key as PageRouteKey) {
    case "about":
      return <AboutPage locale={typedLocale} dict={dict} />;
    case "products":
      return <ProductsPage locale={typedLocale} dict={dict} />;
    case "industries":
      return <IndustriesPage locale={typedLocale} dict={dict} />;
    case "services":
      return <ServicesPage locale={typedLocale} dict={dict} />;
    case "quality":
      return <QualityPage locale={typedLocale} dict={dict} />;
    case "partnerships":
      return <PartnershipsPage locale={typedLocale} dict={dict} />;
    case "contact":
      return <ContactPage locale={typedLocale} dict={dict} />;
    case "quote":
      return <QuotePage locale={typedLocale} dict={dict} />;
  }
}
