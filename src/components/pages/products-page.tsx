import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href, categoryHref } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { packagingLine, productName } from "@/lib/catalogue-query";
import { flattenCatalogue, loadCatalogue } from "@/lib/catalogue-source";
import { CatalogueBrowser, type BrowserProduct } from "@/components/catalogue-browser";
import { PageHeader, Section, SectionIntro, Stat } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { ScrollStory } from "@/components/motion/scroll-story";

/**
 * Products index: the searchable catalogue, its category overview and the
 * quotation call to action. Reads the published catalogue from the database,
 * so administrator edits appear here.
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
    name: productName(entry.product, locale),
    searchTerms: [entry.product.name, entry.product.nameEn].filter(Boolean).join(" "),
    categorySlug: entry.category.slug,
    categoryName: entry.category.name[locale],
    groupName: entry.group.name,
    productSlug: entry.id.split("/")[1] ?? "",
    packaging: packagingLine(entry.product, locale),
    imageUrl: entry.product.image?.url ?? null,
    imageAlt: entry.product.image
      ? locale === "en"
        ? entry.product.image.altEn || entry.product.image.altFr
        : entry.product.image.altFr || entry.product.image.altEn
      : "",
  }));

  const categories = catalogue.map((category) => ({
    slug: category.slug,
    name: category.name[locale],
  }));

  return (
    <>
      <PageHeader
        index="03 / 08"
        scene="weave"
        eyebrow={dict.products.eyebrow}
        title={dict.products.title}
        lead={dict.products.lead}
      />

      <section className="border-b border-border bg-surface">
        <dl className="container-page grid gap-8 py-10 sm:grid-cols-3">
          <Stat tone="light" value={stats.categories} label={dict.products.categoryLabel} />
          <Stat tone="light" value={stats.groups} label={dict.common.groups} />
          <Stat tone="light" value={stats.products} label={dict.common.products} />
        </dl>
      </section>

      <Section tone="light">
        <CatalogueBrowser
          locale={locale}
          dict={dict}
          products={browserProducts}
          categories={categories}
        />
      </Section>

      <Section tone="raised">
        <SectionIntro
          eyebrow={dict.products.groupsInCategory}
          title={dict.products.eyebrow}
          lead={dict.products.detailNote}
        />

        <ScrollStory>
          <ul
            data-story="rows"
            className="mt-12 grid gap-px border border-border bg-border lg:grid-cols-2"
          >
          {catalogue.map((category) => (
            <li key={category.slug} className="bg-surface-raised">
              <div className="flex h-full flex-col p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-heading-3 text-content">{category.name[locale]}</h3>
                  <Link
                    href={categoryHref(locale, category.slug)}
                    className="link-edge shrink-0 font-display text-[0.8125rem] font-semibold text-action hover:text-action-hover"
                  >
                    {dict.common.viewProducts}
                    <ArrowRight />
                  </Link>
                </div>

                <p className="mt-3 text-[0.9375rem] text-content-muted">
                  {
                    dict.products.categoryIntro[
                      category.slug as keyof typeof dict.products.categoryIntro
                    ]
                  }
                </p>

                <dl className="mt-6 space-y-3 border-t border-border pt-4">
                  {category.groups.map((group) => (
                    <div key={group.name} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-4">
                      <dt className="font-display text-[0.8125rem] font-semibold tracking-[0.02em] text-accent-content">
                        {group.name}
                      </dt>
                      <dd className="text-[0.875rem] text-content-muted">
                        {group.products.map((product) => productName(product, locale)).join(" · ")}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
          </ul>
        </ScrollStory>
      </Section>

      <CtaBand
        eyebrow={dict.quote.eyebrow}
        title={dict.quote.title}
        body={dict.quote.lead}
        actions={[
          { href: href("quote", locale), label: dict.common.requestQuote },
          { href: href("contact", locale), label: dict.common.contactUs, kind: "ghost" },
        ]}
      />
    </>
  );
}
