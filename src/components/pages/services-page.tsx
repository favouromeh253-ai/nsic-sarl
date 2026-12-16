import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow, GoldRule } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";

/** Services: what the relationship looks like, and how an enquiry moves. */
export function ServicesPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <PageHeader
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        lead={dict.services.lead}
      />

      <Section tone="light">
        <ol className="grid gap-px border border-border bg-border md:grid-cols-2">
          {dict.services.items.map((item, index) => (
            <li key={item.title} className="bg-surface p-6 sm:p-8">
              <span className="font-display text-[0.75rem] font-semibold tracking-[0.14em] text-accent-content tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 font-display text-lg font-semibold text-content">
                {item.title}
              </h2>
              <p className="mt-2 text-content-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="raised">
        <Eyebrow>{dict.services.processTitle}</Eyebrow>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.services.process.map((step) => (
            <li key={step.step} className="border-t border-border-strong pt-5">
              <span className="font-display text-[0.75rem] font-semibold tracking-[0.14em] text-accent-content tabular-nums">
                {step.step}
              </span>
              <h2 className="mt-2 font-display text-base font-semibold text-content">
                {step.title}
              </h2>
              <p className="mt-1 text-[0.9375rem] text-content-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.services.eyebrow}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{dict.services.ctaTitle}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
            {dict.services.ctaBody}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={href("quote", locale)}
              className="inline-flex items-center gap-2 bg-accent px-5 py-3 font-display font-semibold text-ink-900 transition-colors hover:bg-gold-400"
            >
              {dict.common.requestQuote}
              <ArrowRight />
            </Link>
            <Link
              href={href("products", locale)}
              className="inline-flex items-center gap-2 border border-border-inverse px-5 py-3 font-display font-semibold text-content-inverse transition-colors hover:bg-surface-inverse-raised"
            >
              {dict.common.viewProducts}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
