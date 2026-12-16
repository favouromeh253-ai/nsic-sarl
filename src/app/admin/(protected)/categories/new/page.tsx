import { CategoryForm } from "@/components/admin/category-form";
import { AdminHeading, AdminNotice } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminCategoryNewPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div>
      <AdminHeading title="New category" />
      <AdminNotice error={params.error} />
      <CategoryForm />
    </div>
  );
}
