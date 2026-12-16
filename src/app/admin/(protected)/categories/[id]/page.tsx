import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db/pool";
import { getCategoryById } from "@/lib/admin/categories";
import { listGroups } from "@/lib/admin/groups";
import { CategoryDeleteForm, CategoryForm } from "@/components/admin/category-form";
import { AdminHeading, AdminNotice } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminCategoryEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;

  const category = await getCategoryById(db, id);
  if (!category) notFound();

  const groups = await listGroups(db, { categoryId: id });

  return (
    <div>
      <AdminHeading title={category.name_en}>
        <Link href="/admin/categories" className="text-[0.8125rem] font-semibold text-action">
          Back to categories
        </Link>
      </AdminHeading>

      <AdminNotice notice={query.notice} error={query.error} />

      <p className="mb-6 text-[0.8125rem] text-content-muted">
        {category.product_count} product{category.product_count === 1 ? "" : "s"} in this
        category · {groups.length} group{groups.length === 1 ? "" : "s"}
      </p>

      <CategoryForm category={category} />

      <section className="mt-10 max-w-3xl">
        <h2 className="font-display font-semibold text-content">Groups in this category</h2>
        {groups.length === 0 ? (
          <p className="mt-2 text-[0.875rem] text-content-muted">No groups yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border border-y border-border text-[0.875rem]">
            {groups.map((group) => (
              <li key={group.id} className="flex items-baseline justify-between gap-4 py-3">
                <Link
                  href={`/admin/groups/${group.id}`}
                  className="font-semibold text-action hover:text-action-hover"
                >
                  {group.name}
                </Link>
                <span className="text-content-muted">{group.product_count} products</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <CategoryDeleteForm id={category.id} name={category.name_en} />
    </div>
  );
}
