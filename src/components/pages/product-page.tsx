import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href, categoryHref, productHref } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow, GoldRule } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";
import { slugify } from "@/lib/catalogue-query";
import { loadCatalogue } from "@/lib/catalogue-source";
import { site } from "@/lib/site";
import { BreadcrumbJsonLd, ProductJsonLd } from "@/components/structured-data";

/**
 * A single catalogue entry.
 *
 * The page repeats only what the source catalogue states — name, group,
 * category, packaging and net quantity — and says so plainly when the source is
 * silent. No specification, grade, price or availability is invented.
 */
export async function ProductPage({
  locale,
  dict,
  categorySlug,
  productSlug,
}: {
  locale: Locale;
  dict: Dictionary;
  categorySlug: string;
  productSlug: string;
}) {
  const catalogue = await loadCatalogue();
  const category = catalogue.find((entry) => entry.slug === categorySlug);
  if (!category) return null;

  const group = category.groups.find((candidate) =>
    candidate.products.some((item) => slugify(item.name) === productSlug),
  );
  const product = group?.products.find((item) => slugify(item.name) === productSlug);
  if (!group || !product) return null;
  const packaging =
    locale === "en" ? (product.packagingEn ?? product.packaging) : product.packaging;
  const rows = [
    { label: dict.products.groupLabel, value: group.name, stated: true },
    { label: dict.common.packaging, value: packaging, stated: Boolean(packaging) },
    { label: dict.common.unit, value: product.unit, stated: Boolean(product.unit) },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          {
            name: locale === "en" ? "Home" : "Accueil",
            url: `${site.url}${href("home", locale)}`,
          },
          {
            name: locale === "en" ? "Products" : "Produits",
            url: `${site.url}${href("products", locale)}`,
          },
          {
            name: category.name[locale],
            url: `${site.url}${categoryHref(locale, category.slug)}`,
          },
          {
            name: product.name,
            url: `${site.url}${productHref(locale, category.slug, slugify(product.name))}`,
          },
        ]}
      />
      <ProductJsonLd
        name={product.name}
        category={category.name[locale]}
        url={`${site.url}${productHref(locale, category.slug, slugify(product.name))}`}
      />

      <PageHeader
        eyebrow={category.name[locale]}
        title={product.name}
        lead={group.name}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Link
              href={categoryHref(locale, category.slug)}
              className="inline-flex items-center gap-2 font-display text-[0.875rem] font-semibold text-action hover:text-action-hover"
            >
              <span aria-hidden="true">←</span>
              {dict.products.backToCategory}
            </Link>

            <dl className="mt-8 divide-y divide-border border-y border-border">
              {rows.map((row) => (
                <div key={row.label} className="flex flex-wrap items-baseline gap-4 py-4">
                  <dt className="w-40 shrink-0 text-[0.75rem] font-semibold tracking-[0.1em] text-content-muted uppercase">
                    {row.label}
                  </dt>
                  <dd
                    className={`text-[0.9375rem] ${
                      row.stated ? "text-content" : "text-content-muted"
                    }`}
                  >
                    {row.value ?? dict.common.notStated}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 max-w-xl border-l border-border-accent pl-4 text-[0.8125rem] text-content-muted">
              {dict.products.detailNote}
            </p>
          </div>

          <aside className="self-start border border-border bg-surface-raised p-6 sm:p-8">
            <Eyebrow>{dict.quote.eyebrow}</Eyebrow>
            <p className="mt-3 text-[0.9375rem] text-content-muted">{dict.quote.sidebarBody}</p>
            <Link
              href={`${href("quote", locale)}?productInterest=${encodeURIComponent(product.name)}`}
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-action px-6 py-4 font-display font-semibold text-action-content transition-colors hover:bg-action-hover"
            >
              {dict.products.quoteForProduct}
              <ArrowRight />
            </Link>
          </aside>
        </div>
      </Section>

      <Section tone="dark">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.products.groupsInCategory}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{category.name[locale]}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
            {dict.products.detailNote}
          </p>
          <Link
            href={categoryHref(locale, category.slug)}
            className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse underline decoration-accent-content-inverse/40 underline-offset-[6px] transition-colors hover:decoration-accent-content-inverse"
          >
            {dict.common.viewProducts}
            <ArrowRight />
          </Link>
        </div>
      </Section>
    </>
  );
}