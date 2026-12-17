import { type Locale, site } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, SectionIntro } from "@/components/layout-primitives";
import { BrandPlate } from "@/components/ui/brand-visual";
import { CtaBand } from "@/components/ui/cta-band";

/**
 * Quality & documentation: where the information comes from, and which
 * documents exist. Nothing here claims a certification.
 */
export function QualityPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <PageHeader
        index="06 / 08"
        scene="weave"
        eyebrow={dict.quality.eyebrow}
        title={dict.quality.title}
        lead={dict.quality.lead}
        aside={<BrandPlate caption={site.motto} className="min-h-[18rem]" />}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionIntro title={dict.quality.positionTitle} />
            <p className="mt-8 max-w-2xl text-content-muted">{dict.quality.positionBody}</p>
            <p className="mt-4 max-w-2xl text-content-muted">{dict.quality.positionBody2}</p>
          </div>

          <aside className="self-start border-l border-border-accent pl-6">
            <h2 className="font-display text-lg font-semibold text-content">
              {dict.quality.traceTitle}
            </h2>
            <p className="mt-3 text-[0.9375rem] text-content-muted">{dict.quality.traceBody}</p>
          </aside>
        </div>
      </Section>

      <Section tone="raised">
        <SectionIntro
          eyebrow={dict.quality.eyebrow}
          title={dict.quality.docsTitle}
          lead={dict.quality.docsBody}
        />

        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
          {dict.quality.docs.map((doc, index) => (
            <li key={doc.title} className="bg-surface-raised p-6 sm:p-8">
              <span className="index-numeral text-accent-content">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-content">
                {doc.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-content-muted">{doc.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-2xl border-l border-border-accent pl-4 text-[0.875rem] text-content-muted">
          {dict.quality.docsNote}
        </p>
      </Section>

      <CtaBand
        eyebrow={dict.quality.eyebrow}
        title={dict.quality.ctaTitle}
        body={dict.quality.ctaBody}
        actions={[
          { href: href("quote", locale), label: dict.common.requestQuote },
          { href: href("contact", locale), label: dict.common.contactUs, kind: "ghost" },
        ]}
      />
    </>
  );
}
