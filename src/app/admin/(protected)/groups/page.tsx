import Link from "next/link";
import { db } from "@/lib/db/pool";
import { listGroups } from "@/lib/admin/groups";
import { listCategories } from "@/lib/admin/categories";
import { AdminHeading, AdminNotice, buttonClass, inputClass } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminGroupsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; notice?: string; error?: string }>;
}) {
  const params = await searchParams;
  const categoryId = (params.category ?? "").trim();

  const [groups, categories] = await Promise.all([
    listGroups(db, { categoryId: categoryId || undefined }),
    listCategories(db),
  ]);

  return (
    <div>
      <AdminHeading title="Product groups">
        <Link href="/admin/groups/new" className={buttonClass}>
          New group
        </Link>
      </AdminHeading>

      <AdminNotice notice={params.notice} error={params.error} />

      <form method="get" action="/admin/groups" className="mb-6 flex flex-wrap items-end gap-4">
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
          Filter
        </button>
      </form>

      <div className="overflow-x-auto border border-border">
        <table className="w-full border-collapse text-left text-[0.875rem]">
          <thead className="bg-surface-raised">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Group</th>
              <th scope="col" className="px-4 py-3 font-semibold">Category</th>
              <th scope="col" className="px-4 py-3 font-semibold">Products</th>
              <th scope="col" className="px-4 py-3 font-semibold">Order</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <tr key={group.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/groups/${group.id}`}
                    className="font-semibold text-action hover:text-action-hover"
                  >
                    {group.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-content-muted">{group.category_name_en}</td>
                <td className="px-4 py-3 tabular-nums">{group.product_count}</td>
                <td className="px-4 py-3 tabular-nums">{group.sort_order}</td>
              </tr>
            ))}
            {groups.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-content-muted">
                  No groups in this category.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
