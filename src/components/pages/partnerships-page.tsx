import { type Locale, site } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, SectionIntro } from "@/components/layout-primitives";
import { BrandPlateLight } from "@/components/ui/brand-visual";
import { CtaBand } from "@/components/ui/cta-band";

/**
 * Business partnerships: who NSIC wants to hear from and what it brings to a
 * commercial relationship. No partner is named because none has been confirmed.
 */
export function PartnershipsPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <PageHeader
        index="07 / 08"
        scene="lattice"
        eyebrow={dict.partnerships.eyebrow}
        title={dict.partnerships.title}
        lead={dict.partnerships.lead}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <SectionIntro title={dict.partnerships.bodyTitle} />
            <p className="mt-8 text-lead text-content">{dict.partnerships.body}</p>
            <p className="mt-5 max-w-2xl text-content-muted">{dict.partnerships.body2}</p>
          </div>

          <BrandPlateLight
            index="NSIC"
            caption={site.slogan}
            className="hidden min-h-[20rem] self-start lg:block"
          />
        </div>
      </Section>

      <Section tone="raised">
        <SectionIntro
          eyebrow={dict.partnerships.eyebrow}
          title={dict.partnerships.offersTitle}
        />

        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2">
          {dict.partnerships.offers.map((offer, index) => (
            <li key={offer.title} className="bg-surface-raised p-6 sm:p-8">
              <span className="index-numeral text-accent-content">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-content">
                {offer.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-content-muted">{offer.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        eyebrow={dict.partnerships.eyebrow}
        title={dict.partnerships.ctaTitle}
        body={dict.partnerships.ctaBody}
        actions={[
          { href: href("contact", locale), label: dict.common.contactUs },
          { href: href("quote", locale), label: dict.common.requestQuote, kind: "ghost" },
        ]}
      />
    </>
  );
}
