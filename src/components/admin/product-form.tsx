import type { AdminProductDetail } from "@/lib/admin/products";
import type { CategoryRecord } from "@/lib/admin/categories";
import type { GroupRecord } from "@/lib/admin/groups";
import { Field, buttonClass, inputClass, textareaClass } from "@/components/admin/ui";

/**
 * Product create/edit form. A plain POST to /api/admin/products — no client
 * JavaScript required, and the same handler serves both modes.
 */
export function ProductForm({
  product,
  categories,
  groups,
}: {
  product?: AdminProductDetail;
  categories: readonly CategoryRecord[];
  groups: readonly GroupRecord[];
}) {
  const isEdit = Boolean(product);

  return (
    <div className="grid gap-8">
      <form method="post" action="/api/admin/products" className="grid max-w-3xl gap-6">
        <input type="hidden" name="intent" value={isEdit ? "update" : "create"} />
        {product ? <input type="hidden" name="id" value={product.id} /> : null}

        <Field label="Name (as printed in the catalogue)" htmlFor="name">
          <input
            id="name"
            name="name"
            required
            maxLength={160}
            defaultValue={product?.name ?? ""}
            className={inputClass}
          />
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Category" htmlFor="categoryId">
            <select
              id="categoryId"
              name="categoryId"
              required
              defaultValue={product?.category_id ?? ""}
              className={inputClass}
            >
              <option value="">Choose…</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name_en} / {category.name_fr}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Product group"
            htmlFor="groupId"
            hint="The group must belong to the chosen category."
          >
            <select
              id="groupId"
              name="groupId"
              required
              defaultValue={product?.group_id ?? ""}
              className={inputClass}
            >
              <option value="">Choose…</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name} — {group.category_name_en}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <Field label="Packaging (FR)" htmlFor="packagingFr">
            <input
              id="packagingFr"
              name="packagingFr"
              maxLength={160}
              defaultValue={product?.packaging_fr ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Packaging (EN)" htmlFor="packagingEn">
            <input
              id="packagingEn"
              name="packagingEn"
              maxLength={160}
              defaultValue={product?.packaging_en ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Net quantity" htmlFor="unit">
            <input
              id="unit"
              name="unit"
              maxLength={60}
              defaultValue={product?.unit ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Description (FR)" htmlFor="descriptionFr">
          <textarea
            id="descriptionFr"
            name="descriptionFr"
            rows={4}
            maxLength={4000}
            defaultValue={product?.description_fr ?? ""}
            className={textareaClass}
          />
        </Field>

        <Field label="Description (EN)" htmlFor="descriptionEn">
          <textarea
            id="descriptionEn"
            name="descriptionEn"
            rows={4}
            maxLength={4000}
            defaultValue={product?.description_en ?? ""}
            className={textareaClass}
          />
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Display order" htmlFor="sortOrder">
            <input
              id="sortOrder"
              name="sortOrder"
              type="number"
              min={0}
              max={9999}
              defaultValue={product?.sort_order ?? 0}
              className={inputClass}
            />
          </Field>

          <div className="flex items-end">
            <label className="flex items-center gap-2 text-[0.875rem] text-content">
              <input
                type="checkbox"
                name="isPublished"
                defaultChecked={product ? product.is_published : true}
              />
              Published on the public website
            </label>
          </div>
        </div>

        <div>
          <button type="submit" className={buttonClass}>
            {isEdit ? "Save changes" : "Create product"}
          </button>
        </div>
      </form>
    </div>
  );
}

/** Separate form (forms cannot nest) with an explicit confirmation step. */
export function ProductDeleteForm({ id, name }: { id: string; name: string }) {
  return (
    <form
      method="post"
      action="/api/admin/products"
      className="mt-10 max-w-3xl border border-danger/40 p-6"
    >
      <input type="hidden" name="intent" value="delete" />
      <input type="hidden" name="id" value={id} />
      <h2 className="font-display font-semibold text-content">Delete this product</h2>
      <p className="mt-2 text-[0.875rem] text-content-muted">
        This removes the product and its images permanently. Private documents linked to it
        are kept, but lose the association.
      </p>
      <label className="mt-4 flex items-center gap-2 text-[0.875rem] text-content">
        <input type="checkbox" name="confirm" required />
        I confirm I want to delete “{name}”.
      </label>
      <button
        type="submit"
        className="mt-4 inline-flex min-h-11 items-center border border-danger px-4 py-2 text-[0.875rem] font-semibold text-danger hover:bg-danger/5"
      >
        Delete permanently
      </button>
    </form>
  );
}
