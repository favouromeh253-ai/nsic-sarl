import type { CategoryRecord } from "@/lib/admin/categories";
import type { GroupRecord } from "@/lib/admin/groups";
import { Field, buttonClass, inputClass } from "@/components/admin/ui";

/** Product-group create/edit form (plain POST to /api/admin/groups). */
export function GroupForm({
  group,
  categories,
}: {
  group?: GroupRecord;
  categories: readonly CategoryRecord[];
}) {
  const isEdit = Boolean(group);

  return (
    <form method="post" action="/api/admin/groups" className="grid max-w-3xl gap-6">
      <input type="hidden" name="intent" value={isEdit ? "update" : "create"} />
      {group ? <input type="hidden" name="id" value={group.id} /> : null}

      <Field label="Group heading (as printed in the catalogue)" htmlFor="name">
        <input
          id="name"
          name="name"
          required
          maxLength={160}
          defaultValue={group?.name ?? ""}
          className={inputClass}
        />
      </Field>

      <Field
        label="Category"
        htmlFor="categoryId"
        hint="A group can only move to another category while it holds no products."
      >
        <select
          id="categoryId"
          name="categoryId"
          required
          defaultValue={group?.category_id ?? ""}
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

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Display order" htmlFor="sortOrder">
          <input
            id="sortOrder"
            name="sortOrder"
            type="number"
            min={0}
            max={9999}
            defaultValue={group?.sort_order ?? 0}
            className={inputClass}
          />
        </Field>
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-[0.875rem] text-content">
            <input
              type="checkbox"
              name="isPublished"
              defaultChecked={group ? group.is_published : true}
            />
            Published
          </label>
        </div>
      </div>

      <div>
        <button type="submit" className={buttonClass}>
          {isEdit ? "Save changes" : "Create group"}
        </button>
      </div>
    </form>
  );
}

export function GroupDeleteForm({ id, name }: { id: string; name: string }) {
  return (
    <form
      method="post"
      action="/api/admin/groups"
      className="mt-10 max-w-3xl border border-danger/40 p-6"
    >
      <input type="hidden" name="intent" value="delete" />
      <input type="hidden" name="id" value={id} />
      <h2 className="font-display font-semibold text-content">Delete this group</h2>
      <p className="mt-2 text-[0.875rem] text-content-muted">
        A group that still contains products cannot be deleted.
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
