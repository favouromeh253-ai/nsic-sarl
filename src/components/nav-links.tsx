"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/site";
import { href, matchRoute } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";

/** Desktop navigation with a current-page indicator (`aria-current`). */
export function NavLinks({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname() ?? "";
  const current = matchRoute(pathname)?.key ?? null;

  const links = [
    { key: "about", label: dict.nav.about },
    { key: "products", label: dict.nav.products },
    { key: "industries", label: dict.nav.industries },
    { key: "services", label: dict.nav.services },
    { key: "quality", label: dict.nav.quality },
    { key: "partnerships", label: dict.nav.partnerships },
    { key: "contact", label: dict.nav.contact },
  ] as const;

  return (
    <nav aria-label={dict.nav.primary} className="hidden items-center gap-7 lg:flex">
      {links.map((item) => {
        const active = current === item.key;
        return (
          <Link
            key={item.key}
            href={href(item.key, locale)}
            aria-current={active ? "page" : undefined}
            className={`group relative py-1 font-display text-[0.875rem] font-medium tracking-[0.01em] transition-colors duration-[var(--duration-fast)] ${
              active
                ? "text-accent-content-inverse"
                : "text-content-inverse-muted hover:text-content-inverse focus-visible:text-content-inverse"
            }`}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-quiet)] ${
                active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
}
