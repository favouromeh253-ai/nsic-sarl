import Link from "next/link";
import type { Locale } from "@/lib/site";
import { categoryHref, href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { catalogue } from "@/lib/catalogue";
import { PageHeader, Section, Eyebrow, GoldRule } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";

/**
 * Industries: the seven catalogue categories explained as production
 * environments, each linking to its product list.
 */
export function IndustriesPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <PageHeader
        eyebrow={dict.industries.eyebrow}
        title={dict.industries.title}
        lead={dict.industries.lead}
      />

      <Section tone="light">
        <ol className="grid gap-px border border-border bg-border md:grid-cols-2">
          {catalogue.map((category, index) => (
            <li key={category.slug} className="bg-surface p-6 sm:p-8">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-[0.75rem] font-semibold tracking-[0.14em] text-accent-content tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-heading-3 text-content">{category.name[locale]}</h2>
              </div>
              <p className="mt-3 text-content-muted">
                {dict.products.categoryIntro[
                  category.slug as keyof typeof dict.products.categoryIntro
                ]}
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-[0.875rem]">
                <div>
                  <dt className="text-[0.6875rem] tracking-[0.1em] text-content-muted uppercase">
                    {dict.products.groupsInCategory}
                  </dt>
                  <dd className="mt-1 font-display font-semibold text-content">
                    {category.groups.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.6875rem] tracking-[0.1em] text-content-muted uppercase">
                    {dict.products.title}
                  </dt>
                  <dd className="mt-1 font-display font-semibold text-content">
                    {category.groups.reduce((total, group) => total + group.products.length, 0)}
                  </dd>
                </div>
              </dl>
              <Link
                href={categoryHref(locale, category.slug)}
                className="mt-5 inline-flex items-center gap-2 font-display text-[0.875rem] font-semibold text-action transition-colors hover:text-action-hover"
              >
                {dict.industries.viewCategory}
                <ArrowRight />
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.industries.eyebrow}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{dict.industries.ctaTitle}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
            {dict.industries.ctaBody}
          </p>
          <Link
            href={href("contact", locale)}
            className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse underline decoration-accent-content-inverse/40 underline-offset-[6px] transition-colors hover:decoration-accent-content-inverse"
          >
            {dict.common.contactUs}
            <ArrowRight />
          </Link>
        </div>
      </Section>
    </>
  );
}
