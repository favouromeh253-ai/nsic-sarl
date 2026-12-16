import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href, productHref } from "@/i18n/routing";
import { interpolate, type Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow, GoldRule } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";
import { packagingLine, slugify } from "@/lib/catalogue-query";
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
      <PageHeader eyebrow={dict.products.eyebrow} title={category.name[locale]} lead={intro} />

      <Section tone="light">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Link
            href={href("products", locale)}
            className="inline-flex items-center gap-2 font-display text-[0.875rem] font-semibold text-action hover:text-action-hover"
          >
            <span aria-hidden="true">←</span>
            {dict.common.backToProducts}
          </Link>
          <p className="text-[0.8125rem] tracking-[0.02em] text-content-muted">
            {interpolate(dict.products.entriesCount, { count: entries.length })}
          </p>
        </div>

        <div className="mt-8 grid gap-px border border-border bg-border">
          {category.groups.map((group) => (
            <section key={group.name} className="bg-surface p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-content">{group.name}</h2>
              <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
                {group.products.map((product) => {
                  const line = packagingLine(product, locale);
                  return (
                    <li key={product.name}>
                      <Link
                        href={productHref(locale, category.slug, slugify(product.name))}
                        className="flex items-baseline justify-between gap-4 border-b border-border py-3 text-[0.9375rem] text-content transition-colors hover:text-action"
                      >
                        <span>{product.name}</span>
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

        <p className="mt-8 max-w-2xl border-l border-border-accent pl-4 text-[0.8125rem] text-content-muted">
          {dict.products.detailNote}
        </p>
      </Section>

      <Section tone="dark">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.quote.eyebrow}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{dict.quote.title}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">{dict.quote.lead}</p>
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