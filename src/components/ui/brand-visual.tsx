import { site } from "@/lib/site";

/**
 * Brand plates.
 *
 * Deliberate, self-contained visual compositions built from the site's own
 * typography, palette and rules. They occupy the places where product and
 * facility photography will later be placed, so a photograph can be dropped in
 * without touching layout: swap the `<BrandPlate />` for an `<Image />`.
 *
 * Nothing here is a photograph and nothing pretends to be one.
 */

export function BrandPlate({
  index,
  caption,
  className,
}: {
  index?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative isolate overflow-hidden bg-surface-inverse ${className ?? ""}`}
    >
      <div className="pattern-grid absolute inset-0" />
      <div className="pattern-hatch absolute inset-0 opacity-70" />
      {/* Warm light falling from the top-left, echoing the logo's gold arc. */}
      <div
        className="absolute -top-1/3 -left-1/4 h-[36rem] w-[36rem] rounded-full opacity-[0.18] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-green-500), transparent 65%)" }}
      />
      <div
        className="absolute -right-24 -bottom-32 h-[28rem] w-[28rem] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: "radial-gradient(circle, var(--color-gold-500), transparent 65%)" }}
      />

      {/* Inset hairline frame with gold corners. */}
      <div className="absolute inset-4 border border-border-inverse sm:inset-6" />
      <span className="absolute top-4 left-4 h-8 w-px bg-accent sm:top-6 sm:left-6" />
      <span className="absolute top-4 left-4 h-px w-8 bg-accent sm:top-6 sm:left-6" />
      <span className="absolute right-4 bottom-4 h-8 w-px bg-accent sm:right-6 sm:bottom-6" />
      <span className="absolute right-4 bottom-4 h-px w-8 bg-accent sm:right-6 sm:bottom-6" />

      <div className="relative flex h-full min-h-[16rem] flex-col justify-between p-8 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          {index ? <span className="index-numeral text-accent-content-inverse">{index}</span> : <span />}
          <span className="font-display text-[0.75rem] font-semibold tracking-[0.18em] text-content-inverse-muted uppercase">
            {site.acronym}
          </span>
        </div>

        {/* Monogram set as texture, not as a logo replacement. */}
        <span className="pointer-events-none block font-display text-[5.5rem] leading-[0.8] font-bold tracking-[-0.04em] text-content-inverse/[0.08] select-none sm:text-[7.5rem]">
          NSIC
        </span>

        <div>
          <div className="rule-gold mb-4 w-12" />
          <p className="max-w-[22ch] font-display text-[0.9375rem] leading-snug font-semibold text-content-inverse">
            {caption ?? site.slogan}
          </p>
        </div>
      </div>
    </div>
  );
}

/** A light sibling of the plate, for use on cream surfaces. */
export function BrandPlateLight({
  index,
  caption,
  className,
}: {
  index?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative isolate overflow-hidden border border-border bg-surface-raised ${className ?? ""}`}
    >
      <div className="pattern-grid-light absolute inset-0" />
      <span className="absolute top-0 left-0 h-10 w-px bg-border-accent" />
      <span className="absolute top-0 left-0 h-px w-10 bg-border-accent" />
      <span className="absolute right-0 bottom-0 h-10 w-px bg-border-accent" />
      <span className="absolute right-0 bottom-0 h-px w-10 bg-border-accent" />

      <div className="relative flex h-full min-h-[12rem] flex-col justify-between p-7">
        {index ? <span className="index-numeral text-accent-content">{index}</span> : <span />}
        <span className="pointer-events-none block font-display text-[4.5rem] leading-[0.8] font-bold tracking-[-0.04em] text-content/[0.06] select-none">
          NSIC
        </span>
        <p className="max-w-[24ch] font-display text-[0.875rem] leading-snug font-semibold text-content">
          {caption ?? site.tagline}
        </p>
      </div>
    </div>
  );
}

/** Numbered marker used above editorial blocks. */
export function StepMarker({ value, tone = "light" }: { value: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={`index-numeral ${tone === "dark" ? "text-accent-content-inverse" : "text-accent-content"}`}
    >
      {value}
    </span>
  );
}
