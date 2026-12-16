import Link from "next/link";
import { site, telHref, whatsappHref, type Locale } from "@/lib/site";
import { href, ROUTES } from "@/i18n/routing";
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
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold tracking-[0.02em]">
              {site.shortName}
            </p>
            <p className="mt-1 text-[0.75rem] tracking-[0.12em] text-accent-content-inverse uppercase">
              {site.acronym} · {site.location.city}–{site.location.district}
            </p>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-content-inverse-muted">
              {dict.footer.about}
            </p>
            <p className="mt-5 font-display text-[0.9375rem] italic text-accent-content-inverse">
              {site.tagline}
            </p>
          </div>

          <nav aria-label={dict.footer.exploreTitle}>
            <h2 className="text-[0.75rem] tracking-[0.14em] text-content-inverse-muted uppercase">
              {dict.footer.exploreTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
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
            <h2 className="text-[0.75rem] tracking-[0.14em] text-content-inverse-muted uppercase">
              {dict.footer.legalTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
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
            <h2 className="text-[0.75rem] tracking-[0.14em] text-content-inverse-muted uppercase">
              {dict.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-content-inverse-muted">
              {site.contact.phones.map((phone) => (
                <li key={phone}>
                  <a href={telHref(phone)} className="transition-colors hover:text-accent-content-inverse">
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

            <Link
              href={href("quote", locale)}
              className="mt-6 inline-flex items-center gap-2 border-b border-accent-content-inverse pb-1 font-display text-[0.9375rem] font-semibold text-accent-content-inverse transition-colors hover:border-gold-200"
            >
              {dict.common.requestQuote}
              <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border-inverse pt-6 text-[0.8125rem] text-content-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. {dict.footer.rights}
          </p>
          <p>
            {interpolate(dict.footer.registration, {
              rccm: site.registration.rccm,
              niu: site.registration.niu,
            })}
          </p>
        </div>

        <p className="mt-4 text-[0.75rem] text-content-inverse-muted/70">
          {dict.footer.socialTitle}: {site.social.facebook} · {site.social.linkedin}
        </p>
      </div>
    </footer>
  );
}
