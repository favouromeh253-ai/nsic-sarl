"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/site";
import { categoryHref } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { interpolate } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";

/**
 * Catalogue browser: search, category filter and the product grid.
 *
 * Client-side only because the filter must respond to typing without a round
 * trip. The data arrives already flattened and serialised from the server
 * page, so no catalogue logic ships to the browser beyond string matching.
 */

export type BrowserProduct = {
  readonly id: string;
  readonly name: string;
  /** Both language names, so a search finds the product in either locale. */
  readonly searchTerms?: string;
  readonly categorySlug: string;
  readonly categoryName: string;
  readonly groupName: string;
  readonly productSlug: string;
  readonly packaging: string | null;
  readonly imageUrl: string | null;
  readonly imageAlt: string;
};

export type BrowserCategory = {
  readonly slug: string;
  readonly name: string;
};

/** Strip diacritics and lowercase, mirroring the server-side search helper. */
function fold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function CatalogueBrowser({
  locale,
  dict,
  products,
  categories,
  initialCategory,
}: {
  locale: Locale;
  dict: Dictionary;
  products: readonly BrowserProduct[];
  categories: readonly BrowserCategory[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory ?? "");

  const visible = useMemo(() => {
    const needle = fold(query.trim());
    return products.filter((product) => {
      if (category && product.categorySlug !== category) return false;
      if (!needle) return true;
      return fold(
        `${product.name} ${product.searchTerms ?? ""} ${product.groupName} ${product.categoryName}`,
      ).includes(needle);
    });
  }, [products, query, category]);

  return (
    <div>
      {/* --- Search ---------------------------------------------------------- */}
      <div className="border-y border-border-strong py-7">
        <label
          htmlFor="catalogue-search"
          className="block text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase"
        >
          {dict.products.searchLabel}
        </label>

        <div className="mt-3 flex items-center gap-3 border-b border-border-strong pb-3 focus-within:border-accent">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="shrink-0 text-content-muted"
          >
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5 14 14" strokeLinecap="square" />
          </svg>

          <input
            id="catalogue-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={dict.products.searchPlaceholder}
            className="min-h-10 w-full bg-transparent font-display text-lg text-content outline-none placeholder:font-body placeholder:text-[0.9375rem] placeholder:text-content-muted/70 sm:text-xl"
          />

          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="shrink-0 border-b border-border-strong pb-0.5 text-[0.8125rem] text-content-muted transition-colors hover:border-content hover:text-content"
            >
              {dict.products.clearSearch}
            </button>
          ) : null}
        </div>
      </div>

      {/* --- Category filter ------------------------------------------------- */}
      <div className="mt-6">
        <p
          id="catalogue-filter-label"
          className="text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase"
        >
          {dict.products.filterLabel}
        </p>

        <div
          role="group"
          aria-labelledby="catalogue-filter-label"
          className="mt-3 flex flex-wrap gap-2"
        >
          <FilterChip active={category === ""} onClick={() => setCategory("")}>
            {dict.products.filterAll}
          </FilterChip>

          {categories.map((item) => (
            <FilterChip
              key={item.slug}
              active={category === item.slug}
              onClick={() => setCategory(item.slug)}
            >
              {item.name}
            </FilterChip>
          ))}
        </div>
      </div>

      {/* --- Result count ---------------------------------------------------- */}
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-3">
        <p aria-live="polite" className="text-[0.875rem] text-content-muted">
          {query
            ? interpolate(dict.products.searchResultsFor, { term: query })
            : interpolate(dict.products.resultsCount, {
                count: visible.length,
                total: products.length,
              })}
        </p>
        {category ? (
          <Link
            href={categoryHref(locale, category)}
            className="link-edge text-[0.8125rem] font-semibold text-action hover:text-action-hover"
          >
            {dict.common.viewProducts}
            <ArrowRight />
          </Link>
        ) : null}
      </div>

      {/* --- Results --------------------------------------------------------- */}
      {visible.length === 0 ? (
        <div className="mt-10 border border-border bg-surface-raised p-10 text-center">
          <p className="font-display text-lg font-semibold text-content">
            {dict.products.noResults}
          </p>
          <p className="mt-2 text-[0.9375rem] text-content-muted">
            {dict.products.noResultsHint}
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <li key={product.id} className="tilt-card bg-surface">
              <Link
                href={`${categoryHref(locale, product.categorySlug)}/${product.productSlug}`}
                className="group flex h-full flex-col justify-between gap-6 p-5 transition-colors hover:bg-surface-raised sm:p-6"
              >
                {product.imageUrl ? (
                  <div className="relative -mx-5 -mt-5 mb-1 aspect-[4/3] overflow-hidden bg-surface-raised sm:-mx-6 sm:-mt-6">
                    <Image
                      src={product.imageUrl}
                      alt={product.imageAlt || product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-quiet)] group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div>
                  <p className="text-[0.6875rem] tracking-[0.12em] text-accent-content uppercase">
                    {product.groupName}
                  </p>
                  <h3 className="mt-2 font-display text-[1.0625rem] leading-snug font-semibold text-content transition-colors group-hover:text-green-700">
                    {product.name}
                  </h3>
                </div>

                <div className="flex items-end justify-between gap-4 border-t border-border pt-3">
                  <span className="text-[0.75rem] text-content-muted">
                    {product.packaging ?? dict.common.notStated}
                  </span>
                  <ArrowRight className="text-accent-content transition-transform duration-[var(--duration-base)] group-hover:translate-x-1" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8 max-w-2xl border-l border-border-accent pl-4 text-[0.8125rem] text-content-muted">
        {dict.products.detailNote}
      </p>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-3.5 py-2 font-display text-[0.8125rem] font-semibold transition-colors duration-[var(--duration-fast)] ${
        active
          ? "border-action bg-action text-action-content"
          : "border-border-strong text-content hover:border-content hover:bg-surface-raised"
      }`}
    >
      {children}
    </button>
  );
}