import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db/pool";
import { getGroupById } from "@/lib/admin/groups";
import { listCategories } from "@/lib/admin/categories";
import { listProducts } from "@/lib/admin/products";
import { GroupDeleteForm, GroupForm } from "@/components/admin/group-form";
import { AdminHeading, AdminNotice } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminGroupEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;

  const group = await getGroupById(db, id);
  if (!group) notFound();

  const [categories, products] = await Promise.all([
    listCategories(db),
    listProducts(db, { groupId: id }),
  ]);

  return (
    <div>
      <AdminHeading title={group.name}>
        <Link href="/admin/groups" className="text-[0.8125rem] font-semibold text-action">
          Back to groups
        </Link>
      </AdminHeading>

      <AdminNotice notice={query.notice} error={query.error} />

      <p className="mb-6 text-[0.8125rem] text-content-muted">
        {group.category_name_en} · {group.product_count} product
        {group.product_count === 1 ? "" : "s"}
      </p>

      <GroupForm group={group} categories={categories} />

      <section className="mt-10 max-w-3xl">
        <h2 className="font-display font-semibold text-content">Products in this group</h2>
        {products.length === 0 ? (
          <p className="mt-2 text-[0.875rem] text-content-muted">No products yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-border border-y border-border text-[0.875rem]">
            {products.map((product) => (
              <li key={product.id} className="flex items-baseline justify-between gap-4 py-3">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="font-semibold text-action hover:text-action-hover"
                >
                  {product.name}
                </Link>
                <span className="text-content-muted">
                  {product.is_published ? "published" : "unpublished"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <GroupDeleteForm id={group.id} name={group.name} />
    </div>
  );
}
