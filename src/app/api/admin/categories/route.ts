import type { NextRequest } from "next/server";
import { db } from "@/lib/db/pool";
import {
  redirectWith,
  requireApiUser,
  readForm,
  revalidateCatalogue,
  unauthorizedRedirect,
} from "@/lib/admin/api";
import {
  createCategory,
  deleteCategory,
  updateCategory,
  validateCategoryInput,
} from "@/lib/admin/categories";

export const runtime = "nodejs";

/** Create, edit and delete product categories. */
export async function POST(request: NextRequest) {
  const user = await requireApiUser();
  if (!user) return unauthorizedRedirect(request);

  const form = await readForm(request);
  const intent = (form.intent ?? "").trim();
  const id = (form.id ?? "").trim();

  if (intent === "delete") {
    if (!id) return redirectWith(request, "/admin/categories", { error: "missing-id" });
    if (form.confirm !== "on") {
      return redirectWith(request, `/admin/categories/${id}`, { error: "confirm-required" });
    }
    const outcome = await deleteCategory(db, id);
    if (!outcome.ok) {
      return redirectWith(request, "/admin/categories", { error: outcome.reason });
    }
    revalidateCatalogue();
    return redirectWith(request, "/admin/categories", { notice: "deleted" });
  }

  if (intent === "create" || intent === "update") {
    const validation = validateCategoryInput(form);
    if (!validation.ok) {
      const back =
        intent === "update" && id ? `/admin/categories/${id}` : "/admin/categories/new";
      return redirectWith(request, back, {
        error: "invalid",
        field: Object.keys(validation.errors)[0] ?? "",
      });
    }

    if (intent === "create") {
      const result = await createCategory(db, validation.value);
      if (!result.ok) {
        return redirectWith(request, "/admin/categories/new", { error: result.reason });
      }
      revalidateCatalogue();
      return redirectWith(request, `/admin/categories/${result.id}`, { notice: "created" });
    }

    const result = await updateCategory(db, id, validation.value);
    if (!result.ok) {
      return redirectWith(request, `/admin/categories/${id}`, { error: result.reason });
    }
    revalidateCatalogue();
    return redirectWith(request, `/admin/categories/${result.id}`, { notice: "saved" });
  }

  return redirectWith(request, "/admin/categories", { error: "unknown-intent" });
}
