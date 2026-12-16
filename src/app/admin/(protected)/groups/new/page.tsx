import { db } from "@/lib/db/pool";
import { listCategories } from "@/lib/admin/categories";
import { GroupForm } from "@/components/admin/group-form";
import { AdminHeading, AdminNotice } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminGroupNewPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const categories = await listCategories(db);

  return (
    <div>
      <AdminHeading title="New product group" />
      <AdminNotice error={params.error} />
      <GroupForm categories={categories} />
    </div>
  );
}
