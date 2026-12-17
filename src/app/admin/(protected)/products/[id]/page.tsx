import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db/pool";
import { getProductById } from "@/lib/admin/products";
import { listCategories } from "@/lib/admin/categories";
import { listGroups } from "@/lib/admin/groups";
import { listMedia, listProductMedia } from "@/lib/media/repository";
import { ProductDeleteForm, ProductForm } from "@/components/admin/product-form";
import { ProductMediaPanel } from "@/components/admin/product-media-panel";
import { AdminHeading, AdminNotice } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function AdminProductEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;

  const product = await getProductById(db, id);
  if (!product) notFound();

  const [categories, groups] = await Promise.all([listCategories(db), listGroups(db)]);
  const [assigned, library] = await Promise.all([
    listProductMedia(db, id),
    listMedia(db),
  ]);

  return (
    <div>
      <AdminHeading title={product.name}>
        <Link href="/admin/products" className="text-[0.8125rem] font-semibold text-action">
          Back to products
        </Link>
      </AdminHeading>

      <AdminNotice notice={query.notice} error={query.error} />

      <p className="mb-6 text-[0.8125rem] text-content-muted">
        {product.category_name_en} · {product.group_name} ·{" "}
        {product.is_published ? "published" : "unpublished"}
      </p>

      <ProductForm product={product} categories={categories} groups={groups} />

      <ProductMediaPanel
        productId={product.id}
        productName={product.name}
        assigned={assigned}
        library={library}
      />

      <ProductDeleteForm id={product.id} name={product.name} />
    </div>
  );
}
