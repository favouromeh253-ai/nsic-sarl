"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href, localeLabel, otherLocale } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";

/**
 * Mobile navigation disclosure.
 *
 * The only interactive island in the page shell. It is a client component so
 * the panel can open without a JavaScript-heavy navigation library, and it
 * keeps the disclosure accessible: a real button with `aria-expanded`, a
 * labelled panel, Escape to close and focus returned to the trigger.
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

export function MobileMenu({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const alternate = otherLocale(locale);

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
        className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-border-inverse"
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
        className="fixed inset-x-0 top-[var(--spacing-header)] max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-b border-border-inverse bg-surface-inverse text-content-inverse"
      >
        <nav aria-label={dict.nav.primary} className="container-page flex flex-col py-4">
          {links.map(({ key, label }) => (
            <Link
              key={key}
              href={href(key, locale)}
              onClick={() => setOpen(false)}
              className="border-b border-border-inverse py-3.5 text-base text-content-inverse-muted transition-colors hover:text-accent-content-inverse"
            >
              {dict.nav[label]}
            </Link>
          ))}

          <Link
            href={href("quote", locale)}
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex items-center justify-center gap-2 bg-accent px-4 py-3 font-display text-[0.9375rem] font-semibold text-ink-900"
          >
            {dict.common.requestQuote}
            <ArrowRight />
          </Link>

          <Link
            href={href("home", alternate)}
            hrefLang={alternate}
            onClick={() => setOpen(false)}
            className="mt-3 py-3 text-center text-[0.8125rem] tracking-[0.08em] text-content-inverse-muted uppercase"
          >
            {localeLabel[alternate]}
          </Link>
        </nav>
      </div>
    </div>
  );
}
