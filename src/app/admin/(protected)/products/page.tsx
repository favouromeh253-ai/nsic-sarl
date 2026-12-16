import Link from "next/link";
import { db } from "@/lib/db/pool";
import { listProducts } from "@/lib/admin/products";
import { listCategories } from "@/lib/admin/categories";
import {
  AdminHeading,
  AdminNotice,
  buttonClass,
  formatUtc,
  inputClass,
} from "@/components/admin/ui";

export const dynamic = "force-dynamic";

/** Product list with search and category filter. */
export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; notice?: string; error?: string }>;
}) {
  const params = await searchParams;
  const search = (params.q ?? "").trim();
  const categoryId = (params.category ?? "").trim();

  const [products, categories] = await Promise.all([
    listProducts(db, { search: search || undefined, categoryId: categoryId || undefined }),
    listCategories(db),
  ]);

  return (
    <div>
      <AdminHeading title="Products">
        <Link href="/admin/products/new" className={buttonClass}>
          New product
        </Link>
      </AdminHeading>

      <AdminNotice notice={params.notice} error={params.error} />

      <form method="get" action="/admin/products" className="mb-6 flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="q" className="text-[0.8125rem] font-semibold text-content">
            Search
          </label>
          <input id="q" name="q" defaultValue={search} className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className="text-[0.8125rem] font-semibold text-content">
            Category
          </label>
          <select id="category" name="category" defaultValue={categoryId} className={inputClass}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name_en} / {category.name_fr}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="min-h-11 border border-border-strong px-4 py-2 text-[0.875rem] font-semibold text-content hover:bg-cream-50"
        >
          Apply
        </button>
      </form>

      <p className="mb-3 text-[0.8125rem] text-content-muted">
        {products.length} product{products.length === 1 ? "" : "s"}
      </p>

      <div className="overflow-x-auto border border-border">
        <table className="w-full border-collapse text-left text-[0.875rem]">
          <thead className="bg-surface-raised">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Product</th>
              <th scope="col" className="px-4 py-3 font-semibold">Category / Group</th>
              <th scope="col" className="px-4 py-3 font-semibold">Packaging</th>
              <th scope="col" className="px-4 py-3 font-semibold">Status</th>
              <th scope="col" className="px-4 py-3 font-semibold">Updated</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="font-semibold text-action hover:text-action-hover"
                  >
                    {product.name}
                  </Link>
                  <p className="text-[0.75rem] text-content-muted">{product.slug}</p>
                </td>
                <td className="px-4 py-3">
                  {product.category_name_en}
                  <p className="text-[0.75rem] text-content-muted">{product.group_name}</p>
                </td>
                <td className="px-4 py-3">
                  {product.packaging_fr ?? "—"}
                  <p className="text-[0.75rem] text-content-muted">
                    {product.packaging_en ?? "—"}
                    {product.unit ? ` · ${product.unit}` : ""}
                  </p>
                </td>
                <td className="px-4 py-3">
                  {product.is_published ? "Published" : "Unpublished"}
                </td>
                <td className="px-4 py-3 text-[0.75rem] text-content-muted">
                  {formatUtc(product.updated_at)}
                </td>
              </tr>
            ))}
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-content-muted">
                  No products match these filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
