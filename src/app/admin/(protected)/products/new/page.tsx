import { db } from "@/lib/db/pool";
import { listCategories } from "@/lib/admin/categories";
import { listGroups } from "@/lib/admin/groups";
import { ProductForm } from "@/components/admin/product-form";
import { AdminHeading, AdminNotice } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminProductNewPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const [categories, groups] = await Promise.all([listCategories(db), listGroups(db)]);

  return (
    <div>
      <AdminHeading title="New product" />
      <AdminNotice error={params.error} />
      <ProductForm categories={categories} groups={groups} />
    </div>
  );
}
