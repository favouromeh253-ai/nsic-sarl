import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, SectionIntro } from "@/components/layout-primitives";
import { BrandPlate } from "@/components/ui/brand-visual";
import { ArrowRight } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";

/**
 * Services: what the relationship looks like, and how an enquiry moves from
 * first message to delivered order.
 */
export function ServicesPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <PageHeader
        index="05 / 08"
        scene="orbit"
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        lead={dict.services.lead}
        aside={<BrandPlate index="NSIC" className="min-h-[18rem]" />}
      />

      <Section tone="light">
        <SectionIntro eyebrow={dict.services.eyebrow} title={dict.services.processTitle} />

        <ol className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {dict.services.process.map((step) => (
            <li key={step.step} className="bg-surface p-6 sm:p-7">
              <span className="index-numeral text-accent-content">{step.step}</span>
              <h3 className="mt-4 font-display text-base font-semibold text-content">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-content-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="raised">
        <ul className="border-t border-border-strong">
          {dict.services.items.map((item, index) => (
            <li key={item.title} className="border-b border-border">
              <div className="grid gap-4 py-8 sm:grid-cols-[3.5rem_1fr] sm:gap-10">
                <span className="index-numeral pt-1.5 text-accent-content">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="max-w-3xl">
                  <h3 className="text-heading-3 text-content">{item.title}</h3>
                  <p className="mt-3 text-content-muted">{item.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            href={href("products", locale)}
            className="link-edge font-display font-semibold text-action hover:text-action-hover"
          >
            {dict.common.viewProducts}
            <ArrowRight />
          </Link>
        </div>
      </Section>

      <CtaBand
        eyebrow={dict.services.eyebrow}
        title={dict.services.ctaTitle}
        body={dict.services.ctaBody}
        actions={[
          { href: href("quote", locale), label: dict.common.requestQuote },
          { href: href("products", locale), label: dict.common.viewProducts, kind: "ghost" },
        ]}
      />
    </>
  );
}
