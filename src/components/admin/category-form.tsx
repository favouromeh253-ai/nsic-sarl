import type { CategoryRecord } from "@/lib/admin/categories";
import { Field, buttonClass, inputClass, textareaClass } from "@/components/admin/ui";

/** Category create/edit form (plain POST to /api/admin/categories). */
export function CategoryForm({ category }: { category?: CategoryRecord }) {
  const isEdit = Boolean(category);

  return (
    <form method="post" action="/api/admin/categories" className="grid max-w-3xl gap-6">
      <input type="hidden" name="intent" value={isEdit ? "update" : "create"} />
      {category ? <input type="hidden" name="id" value={category.id} /> : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name (English)" htmlFor="nameEn">
          <input
            id="nameEn"
            name="nameEn"
            required
            maxLength={120}
            defaultValue={category?.name_en ?? ""}
            className={inputClass}
          />
        </Field>
        <Field label="Name (French)" htmlFor="nameFr">
          <input
            id="nameFr"
            name="nameFr"
            required
            maxLength={120}
            defaultValue={category?.name_fr ?? ""}
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Description (English)" htmlFor="descriptionEn">
        <textarea
          id="descriptionEn"
          name="descriptionEn"
          rows={3}
          maxLength={1000}
          defaultValue={category?.description_en ?? ""}
          className={textareaClass}
        />
      </Field>

      <Field label="Description (French)" htmlFor="descriptionFr">
        <textarea
          id="descriptionFr"
          name="descriptionFr"
          rows={3}
          maxLength={1000}
          defaultValue={category?.description_fr ?? ""}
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
            defaultValue={category?.sort_order ?? 0}
            className={inputClass}
          />
        </Field>
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-[0.875rem] text-content">
            <input
              type="checkbox"
              name="isPublished"
              defaultChecked={category ? category.is_published : true}
            />
            Published
          </label>
        </div>
      </div>

      <div>
        <button type="submit" className={buttonClass}>
          {isEdit ? "Save changes" : "Create category"}
        </button>
      </div>
    </form>
  );
}

export function CategoryDeleteForm({ id, name }: { id: string; name: string }) {
  return (
    <form
      method="post"
      action="/api/admin/categories"
      className="mt-10 max-w-3xl border border-danger/40 p-6"
    >
      <input type="hidden" name="intent" value="delete" />
      <input type="hidden" name="id" value={id} />
      <h2 className="font-display font-semibold text-content">Delete this category</h2>
      <p className="mt-2 text-[0.875rem] text-content-muted">
        A category that still contains groups or products cannot be deleted.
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
