import { site } from "@/lib/site";

/**
 * JSON-LD blocks.
 *
 * Only facts the client has confirmed are published: legal name, domain,
 * logo, email, a telephone number, the Douala–Yassa locality and the official
 * slogan. No postal code (the address discrepancy is unresolved), no price, no
 * rating, no certification, no availability.
 */

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // The payload is built from constants in this module, never from user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.legalName,
        alternateName: site.shortName,
        url: site.url,
        logo: `${site.url}${site.logo.src}`,
        email: site.contact.email,
        telephone: site.contact.phones[0],
        slogan: site.slogan,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.city,
          addressRegion: site.location.district,
          addressCountry: site.location.countryCode,
        },
        areaServed: { "@type": "Country", name: "Cameroon" },
      }}
    />
  );
}

export function WebSiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.shortName,
        inLanguage: ["en", "fr"],
        publisher: { "@id": `${site.url}/#organization` },
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: readonly { readonly name: string; readonly url: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url,
        })),
      }}
    />
  );
}

export function ProductJsonLd({
  name,
  category,
  url,
}: {
  name: string;
  category: string;
  url: string;
}) {
  // No offers, price, availability, rating or manufacturer: NSIC is the
  // supplier of a catalogue entry, and none of those values is confirmed.
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name,
        category,
        url,
      }}
    />
  );
}
