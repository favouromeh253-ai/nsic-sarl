import { site } from "@/lib/site";

/**
 * Milestone 1 placeholder.
 *
 * This is deliberately NOT the homepage — it exists so the foundation can be
 * type-checked, linted and built. The bilingual homepage is built in a later
 * milestone, after the design direction and content model are approved.
 */
export default function FoundationPlaceholder() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-6 px-6 py-24">
      <p className="text-eyebrow font-semibold text-content-accent uppercase">
        {site.shortName} · {site.domain}
      </p>
      <h1 className="text-display-2 text-content">Foundation in place.</h1>
      <p className="text-lead max-w-prose text-content-muted">
        The design system, configuration and repository are ready. Site pages are
        delivered in the next milestone.
      </p>
    </main>
  );
}

