"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/site";
import { categoryHref } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { interpolate } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";

/**
 * Catalogue browser: search + category filter.
 *
 * Client-side only because the filter must respond to typing without a round
 * trip. The data arrives already flattened and serialised from the server
 * page, so no catalogue logic ships to the browser beyond string matching.
 */

export type BrowserProduct = {
  readonly id: string;
  readonly name: string;
  readonly categorySlug: string;
  readonly categoryName: string;
  readonly groupName: string;
  readonly productSlug: string;
  readonly packaging: string | null;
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
        `${product.name} ${product.groupName} ${product.categoryName}`,
      ).includes(needle);
    });
  }, [products, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-border py-5 md:flex-row md:items-end md:gap-6">
        <div className="flex-1">
          <label
            htmlFor="catalogue-search"
            className="block text-[0.75rem] font-semibold tracking-[0.1em] text-content-muted uppercase"
          >
            {dict.products.searchLabel}
          </label>
          <div className="mt-2 flex items-center gap-2 border border-border-strong bg-surface-raised px-3 focus-within:border-action">
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              width="16"
              height="16"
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
              className="min-h-11 w-full bg-transparent text-[0.9375rem] text-content outline-none placeholder:text-content-muted/70"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[0.8125rem] text-content-muted underline underline-offset-2 hover:text-action"
              >
                {dict.products.clearSearch}
              </button>
            ) : null}
          </div>
        </div>

        <div className="md:w-64">
          <label
            htmlFor="catalogue-filter"
            className="block text-[0.75rem] font-semibold tracking-[0.1em] text-content-muted uppercase"
          >
            {dict.products.filterLabel}
          </label>
          <select
            id="catalogue-filter"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="mt-2 min-h-11 w-full border border-border-strong bg-surface-raised px-3 text-[0.9375rem] text-content focus:border-action focus-visible:outline-none"
          >
            <option value="">{dict.products.filterAll}</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        <p aria-live="polite" className="text-[0.875rem] text-content-muted">
          {query
            ? interpolate(dict.products.searchResultsFor, { term: query })
            : interpolate(dict.products.resultsCount, {
                count: visible.length,
                total: products.length,
              })}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 border border-border bg-surface-raised p-8 text-center">
          <p className="font-display font-semibold text-content">{dict.products.noResults}</p>
          <p className="mt-2 text-[0.9375rem] text-content-muted">
            {dict.products.noResultsHint}
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <li key={product.id} className="bg-surface">
              <Link
                href={`${categoryHref(locale, product.categorySlug)}/${product.productSlug}`}
                className="group flex h-full flex-col justify-between gap-4 p-5 transition-colors hover:bg-cream-50"
              >
                <div>
                  <p className="text-[0.6875rem] tracking-[0.1em] text-accent-content uppercase">
                    {product.categoryName}
                  </p>
                  <h3 className="mt-1 font-display font-semibold text-content group-hover:text-green-700">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-[0.8125rem] text-content-muted">
                    {product.groupName}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3 text-[0.75rem] text-content-muted">
                  <span>{product.packaging ?? dict.common.notStated}</span>
                  <ArrowRight className="text-accent-content transition-transform group-hover:translate-x-1" />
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

