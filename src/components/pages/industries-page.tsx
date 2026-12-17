import Link from "next/link";
import type { Locale } from "@/lib/site";
import { categoryHref, href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { loadCatalogue } from "@/lib/catalogue-source";
import { PageHeader, Section, SectionIntro } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";

/**
 * Industries: the catalogue categories explained as production environments,
 * each linking to its product list. Reads the published catalogue so the counts
 * track the database.
 */
export async function IndustriesPage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const catalogue = await loadCatalogue();

  return (
    <>
      <PageHeader
        index="04 / 08"
        scene="lattice"
        eyebrow={dict.industries.eyebrow}
        title={dict.industries.title}
        lead={dict.industries.lead}
      />

      <Section tone="light">
        <ol className="border-t border-border-strong">
          {catalogue.map((category, index) => {
            const productCount = category.groups.reduce(
              (total, group) => total + group.products.length,
              0,
            );

            return (
              <li key={category.slug} className="border-b border-border">
                <div className="grid gap-6 py-9 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-10">
                  <span className="index-numeral pt-2 text-accent-content">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="max-w-3xl">
                    <h2 className="text-heading-3 text-content">{category.name[locale]}</h2>
                    <p className="mt-3 text-content-muted">
                      {
                        dict.products.categoryIntro[
                          category.slug as keyof typeof dict.products.categoryIntro
                        ]
                      }
                    </p>

                    <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-[0.875rem]">
                      <div>
                        <dt className="text-[0.6875rem] tracking-[0.12em] text-content-muted uppercase">
                          {dict.products.groupsInCategory}
                        </dt>
                        <dd className="mt-1 font-display font-semibold text-content tabular-nums">
                          {category.groups.length}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.6875rem] tracking-[0.12em] text-content-muted uppercase">
                          {dict.common.products}
                        </dt>
                        <dd className="mt-1 font-display font-semibold text-content tabular-nums">
                          {productCount}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="self-start sm:pt-2 lg:justify-self-end">
                    <Link
                      href={categoryHref(locale, category.slug)}
                      className="link-edge font-display text-[0.875rem] font-semibold text-action hover:text-action-hover"
                    >
                      {dict.industries.viewCategory}
                      <ArrowRight />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section tone="raised">
        <SectionIntro
          align="center"
          eyebrow={dict.products.eyebrow}
          title={dict.home.supplyTitle}
          lead={dict.home.supplyLead}
        />
        <div className="mt-10 flex justify-center">
          <Link
            href={href("products", locale)}
            className="link-edge font-display font-semibold text-action hover:text-action-hover"
          >
            {dict.common.viewAll}
            <ArrowRight />
          </Link>
        </div>
      </Section>

      <CtaBand
        eyebrow={dict.industries.eyebrow}
        title={dict.industries.ctaTitle}
        body={dict.industries.ctaBody}
        actions={[
          { href: href("contact", locale), label: dict.common.contactUs },
          { href: href("quote", locale), label: dict.common.requestQuote, kind: "ghost" },
        ]}
      />
    </>
  );
}
