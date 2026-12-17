import { randomUUID } from "node:crypto";
import type { NextRequest } from "next/server";
import { db } from "@/lib/db/pool";
import { redirectWith, requireApiUser, revalidateCatalogue, unauthorizedRedirect } from "@/lib/admin/api";
import { attachMedia, createMedia, deleteMedia, detachMedia } from "@/lib/media/repository";
import { checkImageUpload } from "@/lib/media/validate";
import { getStorage } from "@/lib/storage";

export const runtime = "nodejs";

/**
 * Media library writes: upload and delete.
 *
 * The file type is decided from the bytes (`checkImageUpload`), never from the
 * browser's filename or MIME header. Stored keys are server-generated UUIDs.
 * Uploading with a `productId` attaches the new asset as that product's primary
 * image in one step.
 */
export async function POST(request: NextRequest) {
  const user = await requireApiUser();
  if (!user) return unauthorizedRedirect(request);

  const form = await request.formData();
  const intent = String(form.get("intent") ?? "");
  const backTo = String(form.get("returnTo") ?? "/admin/media");

  if (intent === "delete") {
    const id = String(form.get("id") ?? "").trim();
    if (!id) return redirectWith(request, backTo, { error: "missing-id" });
    if (String(form.get("confirm") ?? "") !== "on") {
      return redirectWith(request, backTo, { error: "confirm-required" });
    }

    const result = await deleteMedia(db, id);
    if (!result.ok) return redirectWith(request, backTo, { error: result.reason });

    await getStorage().remove(result.storageKey);
    revalidateCatalogue();
    return redirectWith(request, backTo, { notice: "media-deleted" });
  }

  if (intent === "upload") {
    const file = form.get("file");
    if (!(file instanceof File)) return redirectWith(request, backTo, { error: "no-file" });

    const bytes = Buffer.from(await file.arrayBuffer());
    const check = checkImageUpload(bytes);
    if (!check.ok) {
      return redirectWith(request, backTo, { error: `upload-${check.reason}` });
    }

    const storageKey = `${randomUUID()}.${check.image.ext}`;
    await getStorage().put(storageKey, bytes, check.image.mime);

    const media = await createMedia(db, {
      storageKey,
      originalName: (file.name || "upload").slice(0, 200),
      mimeType: check.image.mime,
      byteSize: bytes.length,
      width: check.image.width,
      height: check.image.height,
      altEn: String(form.get("altEn") ?? "").trim().slice(0, 200),
      altFr: String(form.get("altFr") ?? "").trim().slice(0, 200),
      credit: String(form.get("credit") ?? "").trim().slice(0, 200),
      sourceUrl: String(form.get("sourceUrl") ?? "").trim().slice(0, 500) || null,
      licence: String(form.get("licence") ?? "").trim().slice(0, 120),
      createdBy: user.id,
    });

    const productId = String(form.get("productId") ?? "").trim();
    if (productId) {
      await attachMedia(db, productId, media.id, { primary: true });
    }

    revalidateCatalogue();
    return redirectWith(request, backTo, { notice: "media-uploaded" });
  }

  if (intent === "attach" || intent === "detach" || intent === "primary") {
    const productId = String(form.get("productId") ?? "").trim();
    const mediaId = String(form.get("mediaId") ?? "").trim();
    if (!productId || !mediaId) return redirectWith(request, backTo, { error: "missing-id" });

    if (intent === "attach") await attachMedia(db, productId, mediaId);
    if (intent === "primary") await attachMedia(db, productId, mediaId, { primary: true });
    if (intent === "detach") await detachMedia(db, productId, mediaId);

    revalidateCatalogue();
    return redirectWith(request, backTo, { notice: "media-updated" });
  }

  return redirectWith(request, backTo, { error: "unknown-intent" });
}
