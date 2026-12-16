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
  createProduct,
  deleteProduct,
  setProductPublished,
  updateProduct,
  validateProductInput,
} from "@/lib/admin/products";

export const runtime = "nodejs";

/** Create, edit, publish/unpublish and delete products. */
export async function POST(request: NextRequest) {
  const user = await requireApiUser();
  if (!user) return unauthorizedRedirect(request);

  const form = await readForm(request);
  const intent = (form.intent ?? "").trim();
  const id = (form.id ?? "").trim();

  if (intent === "delete") {
    if (!id) return redirectWith(request, "/admin/products", { error: "missing-id" });
    if (form.confirm !== "on") {
      return redirectWith(request, `/admin/products/${id}`, { error: "confirm-required" });
    }
    await deleteProduct(db, id);
    revalidateCatalogue();
    return redirectWith(request, "/admin/products", { notice: "deleted" });
  }

  if (intent === "publish" || intent === "unpublish") {
    if (!id) return redirectWith(request, "/admin/products", { error: "missing-id" });
    await setProductPublished(db, id, intent === "publish");
    revalidateCatalogue();
    return redirectWith(request, "/admin/products", { notice: "published" });
  }

  if (intent === "create" || intent === "update") {
    const validation = validateProductInput(form);
    if (!validation.ok) {
      const back = intent === "update" && id ? `/admin/products/${id}` : "/admin/products/new";
      return redirectWith(request, back, {
        error: "invalid",
        field: Object.keys(validation.errors)[0] ?? "",
      });
    }

    if (intent === "create") {
      const result = await createProduct(db, validation.value);
      if (!result.ok) {
        return redirectWith(request, "/admin/products/new", { error: result.reason });
      }
      revalidateCatalogue();
      return redirectWith(request, `/admin/products/${result.id}`, { notice: "created" });
    }

    const result = await updateProduct(db, id, validation.value);
    if (!result.ok) {
      return redirectWith(request, `/admin/products/${id || ""}`, { error: result.reason });
    }
    revalidateCatalogue();
    return redirectWith(request, `/admin/products/${result.id}`, { notice: "saved" });
  }

  return redirectWith(request, "/admin/products", { error: "unknown-intent" });
}
