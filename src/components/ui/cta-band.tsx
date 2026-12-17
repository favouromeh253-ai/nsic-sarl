import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/ui/button";

/**
 * Closing call-to-action band, shared by the inner pages.
 *
 * Dark band, engineering grid, gold rule, one headline and up to two actions.
 * Keeping it in one component means every page ends the same way instead of
 * each inventing its own footer CTA.
 */
export function CtaBand({
  eyebrow,
  title,
  body,
  actions,
}: {
  eyebrow: string;
  title: string;
  body: string;
  actions: readonly { readonly href: string; readonly label: string; readonly kind?: "primary" | "ghost" }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-surface-inverse text-content-inverse">
      <div aria-hidden="true" className="pattern-grid absolute inset-0 opacity-60" />
      <div className="container-page relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-eyebrow font-display font-semibold tracking-[0.14em] text-accent-content-inverse uppercase">
            <span aria-hidden="true" className="rule-gold inline-block w-6 shrink-0" />
            {eyebrow}
          </p>
          <h2 className="text-display-3 mt-5">{title}</h2>
          <p className="text-lead mt-5 max-w-xl text-content-inverse-muted">{body}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
          <ActionButton {...actions[0]!} />
          {actions[1] ? <ActionButton {...actions[1]} /> : null}
        </div>
      </div>
    </section>
  );
}

function ActionButton({
  href,
  label,
  kind = "primary",
}: {
  href: string;
  label: string;
  kind?: "primary" | "ghost";
}): ReactNode {
  if (kind === "primary") {
    return (
      <Link
        href={href}
        className="inline-flex min-h-12 items-center justify-center gap-2 bg-accent px-6 py-3 font-display text-[0.9375rem] font-semibold text-ink-900 transition-colors hover:bg-gold-400"
      >
        {label}
        <ArrowRight />
      </Link>
    );
  }
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center justify-center gap-2 border border-border-inverse px-6 py-3 font-display text-[0.9375rem] font-semibold text-content-inverse transition-colors hover:border-accent"
    >
      {label}
    </Link>
  );
}
