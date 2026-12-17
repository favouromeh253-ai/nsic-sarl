import Image from "next/image";
import Link from "next/link";
import { site, type Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";
import { MobileMenu } from "@/components/mobile-menu";
import { NavLinks } from "@/components/nav-links";
import { LanguageSwitch } from "@/components/language-switch";

/**
 * Primary navigation.
 *
 * Desktop: one row on the deep-green band — logo lockup at the left, the page
 * links in the middle with a gold active indicator, the language switch and the
 * quotation action at the right. Mobile: a disclosure panel rendered by the
 * client component `MobileMenu`.
 */

export function Nav({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <header className="sticky top-0 z-50 bg-surface-inverse text-content-inverse">
      <div className="container-wide flex h-[var(--spacing-header)] items-center justify-between gap-6">
        <Link
          href={href("home", locale)}
          className="group flex items-center gap-3 focus-visible:outline-offset-4"
          aria-label={`${site.shortName} — ${dict.nav.home}`}
        >
          {/* Official artwork, unmodified. The black plate in the source file is
              why the logo sits on the dark header band rather than on white. */}
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={44}
            height={46}
            className="h-11 w-auto object-contain"
            priority
          />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-[0.9375rem] font-semibold tracking-[0.06em]">
              {site.shortName}
            </span>
            <span className="mt-1.5 flex items-center gap-2 text-[0.625rem] tracking-[0.16em] text-content-inverse-muted uppercase">
              {site.acronym}
              <span aria-hidden="true" className="inline-block h-px w-3 bg-accent/70" />
              {site.location.city}–{site.location.district}
            </span>
          </span>
        </Link>

        <NavLinks locale={locale} dict={dict} />

        <div className="flex items-center gap-4">
          <LanguageSwitch
            locale={locale}
            label={dict.nav.switchToLabel}
            className="hidden text-[0.8125rem] tracking-[0.08em] text-content-inverse-muted uppercase transition-colors hover:text-accent-content-inverse sm:inline-flex sm:items-center sm:gap-2"
          />

          <Link
            href={href("quote", locale)}
            className="hidden items-center gap-2 bg-accent px-4 py-2.5 font-display text-[0.8125rem] font-semibold tracking-[0.02em] text-ink-900 transition-colors duration-[var(--duration-fast)] hover:bg-gold-400 md:inline-flex"
          >
            {dict.common.requestQuote}
            <ArrowRight />
          </Link>

          <MobileMenu locale={locale} dict={dict} />
        </div>
      </div>

      <div aria-hidden="true" className="h-px bg-border-inverse" />
      <div aria-hidden="true" className="rule-gold w-full opacity-30" />
    </header>
  );
}
