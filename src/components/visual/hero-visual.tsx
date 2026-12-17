import Image from "next/image";
import { MoleculeField } from "./molecule";
import { site } from "@/lib/site";

/**
 * Hero visual.
 *
 * A generic chemical-processing photograph (Wikimedia Commons, CC BY 3.0 —
 * see docs/image-attribution.md) under a dark grade, with the molecular lattice
 * layered above it. The photo is atmosphere only: it is never presented as an
 * NSIC facility.
 */
export function HeroVisual({ caption }: { caption?: string }) {
  return (
    <div className="relative isolate min-h-[22rem] overflow-hidden border border-border-inverse bg-surface-inverse lg:min-h-[32rem]">
      <Image
        src="/media/research/distillation-column.jpg"
        alt="Illustrative photograph of a distillation column in a chemical processing plant"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 640px"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-tr from-surface-inverse via-surface-inverse/85 to-surface-inverse/20"
      />
      <div aria-hidden="true" className="pattern-grid absolute inset-0 opacity-60" />

      <MoleculeField />

      <div className="pointer-events-none relative flex h-full flex-col justify-between p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="index-numeral text-accent-content-inverse">{site.acronym}</span>
          <span className="text-[0.625rem] tracking-[0.16em] text-content-inverse-muted uppercase">
            {site.location.city}–{site.location.district}
          </span>
        </div>
        <div>
          <div className="rule-gold mb-4 w-12" />
          <p className="max-w-[24ch] font-display text-[0.9375rem] leading-snug font-semibold text-content-inverse">
            {caption ?? site.slogan}
          </p>
        </div>
      </div>
    </div>
  );
}
