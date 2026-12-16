import Link from "next/link";
import { db } from "@/lib/db/pool";
import { listCategories } from "@/lib/admin/categories";
import { AdminHeading, AdminNotice, buttonClass } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const params = await searchParams;
  const categories = await listCategories(db);

  return (
    <div>
      <AdminHeading title="Categories">
        <Link href="/admin/categories/new" className={buttonClass}>
          New category
        </Link>
      </AdminHeading>

      <AdminNotice notice={params.notice} error={params.error} />

      <div className="overflow-x-auto border border-border">
        <table className="w-full border-collapse text-left text-[0.875rem]">
          <thead className="bg-surface-raised">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Category</th>
              <th scope="col" className="px-4 py-3 font-semibold">Slug</th>
              <th scope="col" className="px-4 py-3 font-semibold">Products</th>
              <th scope="col" className="px-4 py-3 font-semibold">Order</th>
              <th scope="col" className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/categories/${category.id}`}
                    className="font-semibold text-action hover:text-action-hover"
                  >
                    {category.name_en}
                  </Link>
                  <p className="text-[0.75rem] text-content-muted">{category.name_fr}</p>
                </td>
                <td className="px-4 py-3 text-content-muted">{category.slug}</td>
                <td className="px-4 py-3 tabular-nums">{category.product_count}</td>
                <td className="px-4 py-3 tabular-nums">{category.sort_order}</td>
                <td className="px-4 py-3">
                  {category.is_published ? "Published" : "Unpublished"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
