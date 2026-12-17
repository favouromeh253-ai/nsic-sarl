"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";
import { LanguageSwitch } from "@/components/language-switch";

/**
 * Mobile navigation disclosure.
 *
 * The only interactive island in the page shell. A real button with
 * `aria-expanded`, a labelled panel, Escape to close and focus returned to the
 * trigger. The panel carries the full route map, the quotation action and the
 * language switch.
 */

const links = [
  { key: "home", label: "home" },
  { key: "about", label: "about" },
  { key: "products", label: "products" },
  { key: "industries", label: "industries" },
  { key: "services", label: "services" },
  { key: "quality", label: "quality" },
  { key: "partnerships", label: "partnerships" },
  { key: "contact", label: "contact" },
] as const;

export function MobileMenu({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? dict.nav.menuClose : dict.nav.menuOpen}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-border-inverse transition-colors hover:border-accent"
      >
        <span
          aria-hidden="true"
          className={`h-px w-5 bg-current transition-transform duration-[var(--duration-fast)] ${
            open ? "translate-y-[3px] rotate-45" : ""
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-px w-5 bg-current transition-transform duration-[var(--duration-fast)] ${
            open ? "-translate-y-[3px] -rotate-45" : ""
          }`}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-[var(--spacing-header)] max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-t border-border-inverse bg-surface-inverse text-content-inverse shadow-[var(--shadow-overlay)]"
      >
        <div aria-hidden="true" className="pattern-grid absolute inset-0 opacity-60" />

        <nav aria-label={dict.nav.primary} className="container-page relative flex flex-col py-5">
          {links.map(({ key, label }, index) => (
            <Link
              key={key}
              href={href(key, locale)}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-border-inverse py-4 text-[1.0625rem] text-content-inverse transition-colors hover:text-accent-content-inverse"
            >
              <span className="index-numeral text-accent-content-inverse">
                {String(index + 1).padStart(2, "0")}
              </span>
              {dict.nav[label]}
            </Link>
          ))}

          <Link
            href={href("quote", locale)}
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-5 py-3 font-display text-[0.9375rem] font-semibold text-ink-900"
          >
            {dict.common.requestQuote}
            <ArrowRight />
          </Link>

          <LanguageSwitch
            locale={locale}
            label={dict.nav.switchToLabel}
            className="mt-5 self-center py-2 text-[0.8125rem] tracking-[0.08em] text-content-inverse-muted uppercase hover:text-accent-content-inverse"
          />
        </nav>
      </div>
    </div>
  );
}
