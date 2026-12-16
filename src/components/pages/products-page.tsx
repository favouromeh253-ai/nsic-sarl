import type { Locale } from "@/lib/site";
import { href, categoryHref } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { packagingLine } from "@/lib/catalogue-query";
import { flattenCatalogue, loadCatalogue } from "@/lib/catalogue-source";
import { CatalogueBrowser, type BrowserProduct } from "@/components/catalogue-browser";
import { PageHeader, Section, Eyebrow, GoldRule } from "@/components/layout-primitives";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/button";

/**
 * Products index: page header, a searchable grid of every entry, then the
 * category cards with their group structure. Reads the published catalogue
 * from the database, so admin edits appear here.
 */
export async function ProductsPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const catalogue = await loadCatalogue();
  const entries = flattenCatalogue(catalogue);
  const stats = {
    categories: catalogue.length,
    groups: catalogue.reduce((total, category) => total + category.groups.length, 0),
    products: entries.length,
  };

  const browserProducts: BrowserProduct[] = entries.map((entry) => ({
    id: entry.id,
    name: entry.product.name,
    categorySlug: entry.category.slug,
    categoryName: entry.category.name[locale],
    groupName: entry.group.name,
    productSlug: entry.id.split("/")[1] ?? "",
    packaging: packagingLine(entry.product, locale),
  }));

  const categories = catalogue.map((category) => ({
    slug: category.slug,
    name: category.name[locale],
  }));

  return (
    <>
      <PageHeader
        eyebrow={dict.products.eyebrow}
        title={dict.products.title}
        lead={dict.products.lead}
      />

      <Section tone="light">
        <CatalogueBrowser
          locale={locale}
          dict={dict}
          products={browserProducts}
          categories={categories}
        />
      </Section>

      <Section tone="raised">
        <Eyebrow>{dict.products.groupsInCategory}</Eyebrow>
        <ul className="mt-8 grid gap-px border border-border bg-border lg:grid-cols-2">
          {catalogue.map((category) => (
            <li key={category.slug} className="bg-surface-raised p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-heading-3 text-content">{category.name[locale]}</h2>
                <Link
                  href={categoryHref(locale, category.slug)}
                  className="inline-flex shrink-0 items-center gap-1.5 font-display text-[0.8125rem] font-semibold text-action"
                >
                  {dict.common.viewProducts}
                  <ArrowRight />
                </Link>
              </div>
              <p className="mt-2 text-[0.9375rem] text-content-muted">
                {dict.products.categoryIntro[
                  category.slug as keyof typeof dict.products.categoryIntro
                ]}
              </p>
              <dl className="mt-5 space-y-3 border-t border-border pt-4">
                {category.groups.map((group) => (
                  <div key={group.name}>
                    <dt className="font-display text-[0.8125rem] font-semibold tracking-[0.02em] text-accent-content">
                      {group.name}
                    </dt>
                    <dd className="mt-1 text-[0.875rem] text-content-muted">
                      {group.products.map((product) => product.name).join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.quote.eyebrow}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{dict.quote.title}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
            {dict.quote.lead}
          </p>
          <Link
            href={href("quote", locale)}
            className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse underline decoration-accent-content-inverse/40 underline-offset-[6px] transition-colors hover:decoration-accent-content-inverse"
          >
            {dict.common.requestQuote}
            <ArrowRight />
          </Link>
          <p className="mt-8 text-[0.75rem] tracking-[0.1em] text-content-inverse-muted/70 uppercase">
            {stats.categories} {dict.products.categoryLabel} ·{" "}
            {stats.groups} {dict.common.groups} ·{" "}
            {stats.products} {dict.common.products}
          </p>
        </div>
      </Section>
    </>
  );
}
