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
  createGroup,
  deleteGroup,
  updateGroup,
  validateGroupInput,
} from "@/lib/admin/groups";

export const runtime = "nodejs";

/** Create, edit and delete product groups. */
export async function POST(request: NextRequest) {
  const user = await requireApiUser();
  if (!user) return unauthorizedRedirect(request);

  const form = await readForm(request);
  const intent = (form.intent ?? "").trim();
  const id = (form.id ?? "").trim();

  if (intent === "delete") {
    if (!id) return redirectWith(request, "/admin/groups", { error: "missing-id" });
    if (form.confirm !== "on") {
      return redirectWith(request, `/admin/groups/${id}`, { error: "confirm-required" });
    }
    const outcome = await deleteGroup(db, id);
    if (!outcome.ok) {
      return redirectWith(request, "/admin/groups", { error: outcome.reason });
    }
    revalidateCatalogue();
    return redirectWith(request, "/admin/groups", { notice: "deleted" });
  }

  if (intent === "create" || intent === "update") {
    const validation = validateGroupInput(form);
    if (!validation.ok) {
      const back = intent === "update" && id ? `/admin/groups/${id}` : "/admin/groups/new";
      return redirectWith(request, back, {
        error: "invalid",
        field: Object.keys(validation.errors)[0] ?? "",
      });
    }

    if (intent === "create") {
      const result = await createGroup(db, validation.value);
      if (!result.ok) {
        return redirectWith(request, "/admin/groups/new", { error: result.reason });
      }
      revalidateCatalogue();
      return redirectWith(request, `/admin/groups/${result.id}`, { notice: "created" });
    }

    const result = await updateGroup(db, id, validation.value);
    if (!result.ok) {
      return redirectWith(request, `/admin/groups/${id}`, { error: result.reason });
    }
    revalidateCatalogue();
    return redirectWith(request, `/admin/groups/${result.id}`, { notice: "saved" });
  }

  return redirectWith(request, "/admin/groups", { error: "unknown-intent" });
}
