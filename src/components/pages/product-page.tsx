import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/site";
import { href, categoryHref, productHref } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { ScrollStory } from "@/components/motion/scroll-story";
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
  const siblings = group.products.filter((item) => item.name !== product.name);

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
        scene="orbit"
      />

      <Section tone="light">
        <ScrollStory>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div data-story="rise">
            <Link
              href={categoryHref(locale, category.slug)}
              className="inline-flex items-center gap-2 font-display text-[0.875rem] font-semibold text-action hover:text-action-hover"
            >
              <span aria-hidden="true">←</span>
              {dict.products.backToCategory}
            </Link>

            {product.image ? (
              <div className="relative mt-6 aspect-[16/10] overflow-hidden border border-border bg-surface-raised">
                <Image
                  src={product.image.url}
                  alt={
                    (locale === "en"
                      ? product.image.altEn || product.image.altFr
                      : product.image.altFr || product.image.altEn) || product.name
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover"
                  priority
                />
              </div>
            ) : null}

            <dl className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
              {rows.map((row) => (
                <div key={row.label} className="bg-surface-raised p-5 sm:p-6">
                  <dt className="text-[0.6875rem] tracking-[0.14em] text-content-muted uppercase">
                    {row.label}
                  </dt>
                  <dd
                    className={`mt-3 font-display text-lg leading-snug font-semibold ${
                      row.stated ? "text-content" : "text-[0.9375rem] font-normal text-content-muted"
                    }`}
                  >
                    {row.value ?? dict.common.notStated}
                  </dd>
                </div>
              ))}
            </dl>

            {siblings.length > 0 ? (
              <div className="mt-10">
                <h2 className="text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase">
                  {group.name}
                </h2>
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {siblings.map((sibling) => (
                    <li key={sibling.name}>
                      <Link
                        href={productHref(locale, category.slug, slugify(sibling.name))}
                        className="group flex items-baseline justify-between gap-4 py-3 text-[0.9375rem] text-content transition-colors hover:text-action"
                      >
                        {sibling.name}
                        <ArrowRight className="text-accent-content opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <p className="mt-8 max-w-xl border-l border-border-accent pl-4 text-[0.8125rem] text-content-muted">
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
        </ScrollStory>
      </Section>

      <CtaBand
        eyebrow={dict.products.groupsInCategory}
        title={category.name[locale]}
        body={dict.products.detailNote}
        actions={[
          {
            href: `${href("quote", locale)}?productInterest=${encodeURIComponent(product.name)}`,
            label: dict.products.quoteForProduct,
          },
          { href: categoryHref(locale, category.slug), label: dict.common.viewProducts, kind: "ghost" },
        ]}
      />
    </>
  );
}