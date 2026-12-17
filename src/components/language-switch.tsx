"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/site";
import { alternateLocalePath, href, localeLabel, otherLocale } from "@/i18n/routing";

/**
 * Language switcher that stays on the same page.
 *
 * Reads the current pathname and maps it to the equivalent route in the other
 * locale (`/en/products/x` → `/fr/produits/x`). Falls back to that locale's
 * home page only when the current path has no counterpart.
 */
export function LanguageSwitch({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const target = otherLocale(locale);
  const destination = alternateLocalePath(pathname ?? "", target) ?? href("home", target);

  return (
    <Link
      href={destination}
      hrefLang={target}
      aria-label={label}
      className={
        className ??
        "inline-flex items-center gap-2 text-[0.8125rem] tracking-[0.08em] uppercase transition-colors"
      }
    >
      <span aria-hidden="true" className="opacity-60">
        {locale.toUpperCase()}
      </span>
      <span aria-hidden="true" className="opacity-40">
        /
      </span>
      <span className="font-semibold">{localeLabel[target]}</span>
    </Link>
  );
}
