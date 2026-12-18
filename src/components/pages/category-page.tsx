import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href, productHref } from "@/i18n/routing";
import { interpolate, type Dictionary } from "@/i18n";
import { PageHeader, Section } from "@/components/layout-primitives";
import { BrandPlate } from "@/components/ui/brand-visual";
import { CtaBand } from "@/components/ui/cta-band";
import { ScrollStory } from "@/components/motion/scroll-story";
import { packagingLine, productName, slugify } from "@/lib/catalogue-query";
import { flattenCatalogue, loadCatalogue } from "@/lib/catalogue-source";

/**
 * One catalogue category: its product groups, and every entry in them.
 *
 * Product and group names are shown exactly as the client's catalogue prints
 * them (French source text) in both locales; only the surrounding interface
 * copy is translated. Packaging and unit appear only where the source states
 * them.
 */
export async function CategoryPage({
  locale,
  dict,
  slug,
}: {
  locale: Locale;
  dict: Dictionary;
  slug: string;
}) {
  const catalogue = await loadCatalogue();
  const category = catalogue.find((entry) => entry.slug === slug);
  if (!category) return null;

  const entries = flattenCatalogue([category]);
  const intro = dict.products.categoryIntro[slug as keyof typeof dict.products.categoryIntro];

  return (
    <>
      <PageHeader
        index="03 / 08"
        scene="lattice"
        eyebrow={dict.products.eyebrow}
        title={category.name[locale]}
        lead={intro}
        aside={<BrandPlate index="NSIC" caption={category.name[locale]} className="min-h-[18rem]" />}
      />

      <Section tone="light">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Link
            href={href("products", locale)}
            className="link-edge font-display text-[0.875rem] font-semibold text-action hover:text-action-hover"
          >
            <span aria-hidden="true">←</span>
            {dict.common.backToProducts}
          </Link>
          <p className="text-[0.8125rem] tracking-[0.04em] text-content-muted">
            {interpolate(dict.products.entriesCount, { count: entries.length })}
          </p>
        </div>

        <ScrollStory>
          <div data-story="rows" className="mt-10 grid gap-px border border-border bg-border">
          {category.groups.map((group, groupIndex) => (
            <section key={group.name} className="bg-surface p-6 sm:p-8">
              <div className="flex items-baseline gap-4">
                <span className="index-numeral text-accent-content">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-lg font-semibold text-content">
                  {group.name}
                </h2>
              </div>

              <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
                {group.products.map((product) => {
                  const line = packagingLine(product, locale);
                  return (
                    <li key={product.name} className="border-b border-border">
                      <Link
                        href={productHref(locale, category.slug, slugify(product.name))}
                        className="group flex items-baseline justify-between gap-4 py-3.5 text-[0.9375rem] text-content transition-colors hover:text-action"
                      >
                        <span className="font-display font-medium">
                          {productName(product, locale)}
                        </span>
                        <span className="shrink-0 text-[0.75rem] text-content-muted">
                          {line ?? dict.common.notStated}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          </div>
        </ScrollStory>

        <p className="mt-8 max-w-2xl border-l border-border-accent pl-4 text-[0.8125rem] text-content-muted">
          {dict.products.detailNote}
        </p>
      </Section>

      <CtaBand
        eyebrow={dict.quote.eyebrow}
        title={dict.quote.title}
        body={dict.quote.lead}
        actions={[
          { href: href("quote", locale), label: dict.common.requestQuote },
          { href: href("products", locale), label: dict.common.viewAll, kind: "ghost" },
        ]}
      />
    </>
  );
}
