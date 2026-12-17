import Image from "next/image";
import { db } from "@/lib/db/pool";
import { listMedia } from "@/lib/media/repository";
import { MAX_UPLOAD_BYTES } from "@/lib/media/validate";
import { mediaUrl } from "@/lib/storage";
import {
  AdminHeading,
  AdminNotice,
  buttonClass,
  formatUtc,
  inputClass,
} from "@/components/admin/ui";

export const dynamic = "force-dynamic";

/** Media library: upload, preview, inspect and delete images. */
export default async function AdminMediaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; notice?: string; error?: string }>;
}) {
  const params = await searchParams;
  const search = (params.q ?? "").trim();
  const media = await listMedia(db, { search: search || undefined });

  return (
    <div>
      <AdminHeading title="Media library" />

      <AdminNotice notice={params.notice} error={params.error} />

      {/* --- Upload ---------------------------------------------------------- */}
      <section className="mb-10 border border-border bg-surface-raised p-6">
        <h2 className="font-display font-semibold text-content">Upload an image</h2>
        <p className="mt-1 text-[0.8125rem] text-content-muted">
          JPG, PNG, WebP or AVIF · up to {Math.round(MAX_UPLOAD_BYTES / (1024 * 1024))} MB.
          The type is verified from the file itself. Images are stored outside the public
          folder and served through a controlled route.
        </p>

        <form
          method="post"
          action="/api/admin/media"
          encType="multipart/form-data"
          className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <input type="hidden" name="intent" value="upload" />
          <input type="hidden" name="returnTo" value="/admin/media" />

          <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
            <label htmlFor="file" className="text-[0.8125rem] font-semibold text-content">
              Image file
            </label>
            <input
              id="file"
              name="file"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              required
              className="min-h-11 border border-border-strong bg-surface px-3 py-2 text-[0.875rem]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="altEn" className="text-[0.8125rem] font-semibold text-content">
              Alt text (English)
            </label>
            <input id="altEn" name="altEn" maxLength={200} className={inputClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="altFr" className="text-[0.8125rem] font-semibold text-content">
              Alt text (French)
            </label>
            <input id="altFr" name="altFr" maxLength={200} className={inputClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="credit" className="text-[0.8125rem] font-semibold text-content">
              Credit / photographer
            </label>
            <input id="credit" name="credit" maxLength={200} className={inputClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="licence" className="text-[0.8125rem] font-semibold text-content">
              Licence
            </label>
            <input
              id="licence"
              name="licence"
              maxLength={120}
              placeholder="e.g. CC BY-SA 4.0"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label htmlFor="sourceUrl" className="text-[0.8125rem] font-semibold text-content">
              Source URL
            </label>
            <input
              id="sourceUrl"
              name="sourceUrl"
              type="url"
              maxLength={500}
              placeholder="https://…"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <button type="submit" className={buttonClass}>
              Upload image
            </button>
          </div>
        </form>
      </section>

      {/* --- Search ---------------------------------------------------------- */}
      <form method="get" action="/admin/media" className="mb-6 flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="q" className="text-[0.8125rem] font-semibold text-content">
            Search media
          </label>
          <input id="q" name="q" defaultValue={search} className={inputClass} />
        </div>
        <button
          type="submit"
          className="min-h-11 border border-border-strong px-4 py-2 text-[0.875rem] font-semibold text-content hover:bg-cream-50"
        >
          Search
        </button>
      </form>

      {/* --- Library --------------------------------------------------------- */}
      {media.length === 0 ? (
        <p className="border border-border bg-surface-raised p-8 text-center text-[0.9375rem] text-content-muted">
          No images yet. Upload the first one above.
        </p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {media.map((item) => (
            <li key={item.id} className="border border-border bg-surface-raised">
              <div className="relative aspect-[4/3] bg-surface">
                <Image
                  src={mediaUrl(item.storage_key)}
                  alt={item.alt_en || item.original_name}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-4">
                <p className="truncate text-[0.875rem] font-semibold text-content">
                  {item.original_name}
                </p>
                <dl className="mt-2 space-y-1 text-[0.75rem] text-content-muted">
                  <div className="flex justify-between gap-2">
                    <dt>Dimensions</dt>
                    <dd>{item.width && item.height ? `${item.width} × ${item.height}` : "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Size</dt>
                    <dd>{Math.max(1, Math.round(item.byte_size / 1024))} KB</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Uploaded</dt>
                    <dd>{formatUtc(item.created_at)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Used by</dt>
                    <dd>
                      {item.usage_count} product{item.usage_count === 1 ? "" : "s"}
                    </dd>
                  </div>
                  {item.credit ? (
                    <div className="flex justify-between gap-2">
                      <dt>Credit</dt>
                      <dd className="truncate">{item.credit}</dd>
                    </div>
                  ) : null}
                  {item.licence ? (
                    <div className="flex justify-between gap-2">
                      <dt>Licence</dt>
                      <dd className="truncate">{item.licence}</dd>
                    </div>
                  ) : null}
                </dl>

                <form method="post" action="/api/admin/media" className="mt-3 grid gap-2">
                  <input type="hidden" name="intent" value="delete" />
                  <input type="hidden" name="id" value={item.id} />
                  <input type="hidden" name="returnTo" value="/admin/media" />
                  <label className="flex items-center gap-2 text-[0.75rem] text-content-muted">
                    <input type="checkbox" name="confirm" required />
                    Confirm delete
                  </label>
                  <button
                    type="submit"
                    disabled={item.usage_count > 0}
                    className="border border-danger px-3 py-1.5 text-[0.75rem] font-semibold text-danger hover:bg-danger/5 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {item.usage_count > 0
                      ? "In use — detach it from the product first"
                      : "Delete image"}
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
