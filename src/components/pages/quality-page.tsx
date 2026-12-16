import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow, GoldRule } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";

/** Quality & documentation: provenance of the data, and which documents exist. */
export function QualityPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <PageHeader
        eyebrow={dict.quality.eyebrow}
        title={dict.quality.title}
        lead={dict.quality.lead}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-heading-3">{dict.quality.positionTitle}</h2>
            <p className="mt-4 text-content-muted">{dict.quality.positionBody}</p>
            <p className="mt-4 text-content-muted">{dict.quality.positionBody2}</p>
          </div>
          <div className="border-l border-border-accent pl-5">
            <h2 className="font-display text-lg font-semibold text-content">
              {dict.quality.traceTitle}
            </h2>
            <p className="mt-2 text-content-muted">{dict.quality.traceBody}</p>
          </div>
        </div>
      </Section>

      <Section tone="raised">
        <h2 className="text-heading-3">{dict.quality.docsTitle}</h2>
        <p className="mt-3 max-w-2xl text-content-muted">{dict.quality.docsBody}</p>
        <ul className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
          {dict.quality.docs.map((doc, index) => (
            <li key={doc.title} className="bg-surface-raised p-6">
              <span className="font-display text-[0.75rem] font-semibold tracking-[0.14em] text-accent-content tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display font-semibold text-content">{doc.title}</h3>
              <p className="mt-1 text-[0.9375rem] text-content-muted">{doc.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl border-l border-border-accent pl-4 text-[0.875rem] text-content-muted">
          {dict.quality.docsNote}
        </p>
      </Section>

      <Section tone="dark">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.quality.eyebrow}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{dict.quality.ctaTitle}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
            {dict.quality.ctaBody}
          </p>
          <Link
            href={href("quote", locale)}
            className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse underline decoration-accent-content-inverse/40 underline-offset-[6px] transition-colors hover:decoration-accent-content-inverse"
          >
            {dict.common.requestQuote}
            <ArrowRight />
          </Link>
        </div>
      </Section>
    </>
  );
}
