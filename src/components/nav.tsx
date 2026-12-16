import Image from "next/image";
import Link from "next/link";
import { site, type Locale } from "@/lib/site";
import { href, localeLabel, otherLocale } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";
import { MobileMenu } from "@/components/mobile-menu";

/**
 * Primary navigation.
 *
 * Desktop: a single row on the deep-green band, logo at the left and the
 * quotation action at the right. Mobile: a disclosure panel rendered by the
 * client component `MobileMenu` (the only JavaScript on the page shell).
 */

const links = [
  { key: "about", label: "about" },
  { key: "products", label: "products" },
  { key: "industries", label: "industries" },
  { key: "services", label: "services" },
  { key: "quality", label: "quality" },
  { key: "partnerships", label: "partnerships" },
  { key: "contact", label: "contact" },
] as const;

export function Nav({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const alternate = otherLocale(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-border-inverse bg-surface-inverse text-content-inverse">
      <div className="container-page flex h-[var(--spacing-header)] items-center justify-between gap-6">
        <Link
          href={href("home", locale)}
          className="flex items-center gap-3 focus-visible:outline-offset-4"
          aria-label={`${site.shortName} — ${dict.nav.home}`}
        >
          {/* Official artwork, unmodified. The black plate in the source file is
              why the logo sits on the dark header band rather than on white. */}
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={44}
            height={46}
            className="h-11 w-auto"
            priority
          />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-[0.9375rem] font-semibold tracking-[0.02em]">
              {site.shortName}
            </span>
            <span className="text-[0.6875rem] tracking-[0.14em] text-content-inverse-muted uppercase">
              {site.acronym} · {site.location.city}
            </span>
          </span>
        </Link>

        <nav aria-label={dict.nav.primary} className="hidden items-center gap-6 lg:flex">
          {links.map(({ key, label }) => (
            <Link
              key={key}
              href={href(key, locale)}
              className="text-[0.9375rem] text-content-inverse-muted transition-colors duration-[var(--duration-fast)] hover:text-accent-content-inverse focus-visible:text-accent-content-inverse"
            >
              {dict.nav[label]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={href("home", alternate)}
            hrefLang={alternate}
            className="hidden text-[0.8125rem] tracking-[0.06em] text-content-inverse-muted uppercase transition-colors hover:text-accent-content-inverse sm:block"
            aria-label={dict.nav.switchToLabel}
          >
            {localeLabel[alternate]}
          </Link>

          <Link
            href={href("quote", locale)}
            className="hidden items-center gap-2 bg-accent px-4 py-2.5 font-display text-[0.875rem] font-semibold text-ink-900 transition-colors duration-[var(--duration-fast)] hover:bg-gold-400 md:inline-flex"
          >
            {dict.common.requestQuote}
            <ArrowRight />
          </Link>

          <MobileMenu locale={locale} dict={dict} />
        </div>
      </div>
    </header>
  );
}
