import Link from "next/link";
import Image from "next/image";
import { site, brandLine, telHref, whatsappHref, type Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { interpolate } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";

/**
 * Site footer.
 *
 * Carries the verified company facts (phones, email, RCCM/NIU) and the full
 * route map. No social URLs are emitted: only the page names are verified, so
 * they are printed as text rather than invented as links.
 */
export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const explore = [
    { key: "about", label: dict.nav.about },
    { key: "products", label: dict.nav.products },
    { key: "industries", label: dict.nav.industries },
    { key: "services", label: dict.nav.services },
  ] as const;

  const company = [
    { key: "quality", label: dict.nav.quality },
    { key: "partnerships", label: dict.nav.partnerships },
    { key: "contact", label: dict.nav.contact },
    { key: "quote", label: dict.nav.quote },
  ] as const;

  return (
    <footer className="bg-surface-inverse text-content-inverse">
      <div aria-hidden="true" className="rule-gold w-full opacity-40" />

      {/* Closing statement band */}
      <div className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pattern-grid absolute inset-0 opacity-50" />
        <div className="container-page relative py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <p className="text-eyebrow font-display font-semibold tracking-[0.14em] text-accent-content-inverse uppercase">
                {dict.common.requestQuote}
              </p>
              <p className="text-display-3 mt-5 max-w-[24ch] font-semibold">
                {brandLine[locale]}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Link
                href={href("quote", locale)}
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-6 py-3 font-display text-[0.9375rem] font-semibold text-ink-900 transition-colors hover:bg-gold-400"
              >
                {dict.common.requestQuote}
                <ArrowRight />
              </Link>
              <Link
                href={href("contact", locale)}
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-border-inverse px-6 py-3 font-display text-[0.9375rem] font-semibold text-content-inverse transition-colors hover:border-accent"
              >
                {dict.common.contactUs}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Route map and verified facts */}
      <div className="border-t border-border-inverse">
        <div className="container-page grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center bg-black">
                <Image
                  src={site.logo.src}
                  alt={site.logo.alt}
                  width={48}
                  height={50}
                  className="h-11 w-auto object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[0.9375rem] font-semibold tracking-[0.06em]">
                  {site.shortName}
                </span>
                <span className="mt-1.5 text-[0.625rem] tracking-[0.16em] text-content-inverse-muted uppercase">
                  {site.acronym} · {site.location.city}–{site.location.district}
                </span>
              </span>
            </div>

            <p className="mt-5 text-[0.9375rem] leading-relaxed text-content-inverse-muted">
              {dict.footer.about}
            </p>
            <p className="mt-5 border-l border-border-accent pl-4 font-display text-[0.875rem] leading-snug text-accent-content-inverse italic">
              {site.tagline}
            </p>
          </div>

          <nav aria-label={dict.footer.exploreTitle}>
            <h2 className="text-[0.6875rem] tracking-[0.16em] text-content-inverse-muted uppercase">
              {dict.footer.exploreTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.key}>
                  <Link
                    href={href(item.key, locale)}
                    className="text-[0.9375rem] text-content-inverse-muted transition-colors hover:text-accent-content-inverse"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={dict.footer.legalTitle}>
            <h2 className="text-[0.6875rem] tracking-[0.16em] text-content-inverse-muted uppercase">
              {dict.footer.legalTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {company.map((item) => (
                <li key={item.key}>
                  <Link
                    href={href(item.key, locale)}
                    className="text-[0.9375rem] text-content-inverse-muted transition-colors hover:text-accent-content-inverse"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.6875rem] tracking-[0.16em] text-content-inverse-muted uppercase">
              {dict.footer.contactTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem] text-content-inverse-muted">
              {site.contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={telHref(phone)}
                    className="tabular-nums transition-colors hover:text-accent-content-inverse"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappHref()}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="transition-colors hover:text-accent-content-inverse"
                >
                  {dict.common.whatsapp} · {site.contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors hover:text-accent-content-inverse"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal strip */}
      <div className="border-t border-border-inverse">
        <div className="container-page flex flex-col gap-3 py-6 text-[0.75rem] text-content-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. {dict.footer.rights}
          </p>
          <p className="tracking-[0.04em]">
            {interpolate(dict.footer.registration, {
              rccm: site.registration.rccm,
              niu: site.registration.niu,
            })}
          </p>
        </div>

        <div className="container-page pb-6 text-[0.6875rem] text-content-inverse-muted/70">
          {dict.footer.socialTitle}: {site.social.facebook} · {site.social.linkedin}
        </div>
      </div>
    </footer>
  );
}
