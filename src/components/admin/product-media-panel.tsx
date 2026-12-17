import Image from "next/image";
import { mediaUrl } from "@/lib/storage";
import type { MediaRecord, ProductMediaRow } from "@/lib/media/repository";
import { buttonClass, inputClass } from "@/components/admin/ui";

/**
 * Product image management: list assigned images, set primary, remove an
 * assignment, attach a library asset, or upload straight onto this product.
 */
export function ProductMediaPanel({
  productId,
  productName,
  assigned,
  library,
}: {
  productId: string;
  productName: string;
  assigned: readonly ProductMediaRow[];
  library: readonly MediaRecord[];
}) {
  const returnTo = `/admin/products/${productId}`;

  return (
    <section className="mt-10 max-w-3xl border border-border bg-surface-raised p-6">
      <h2 className="font-display font-semibold text-content">Product images</h2>
      <p className="mt-1 text-[0.875rem] text-content-muted">
        The primary image appears on catalogue cards and on the product page. Images are
        stored outside the public folder and served through a controlled route.
      </p>

      {assigned.length === 0 ? (
        <p className="mt-5 border border-border bg-surface p-5 text-[0.875rem] text-content-muted">
          No image assigned to “{productName}” yet — the public page shows a typographic
          placeholder instead.
        </p>
      ) : (
        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
          {assigned.map((item) => (
            <li key={item.id} className="border border-border bg-surface">
              <div className="relative aspect-[4/3]">
                <Image
                  src={mediaUrl(item.storage_key)}
                  alt={item.alt_en || item.original_name}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover"
                />
                {item.is_primary ? (
                  <span className="absolute top-2 left-2 bg-accent px-2 py-0.5 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-900 uppercase">
                    Primary
                  </span>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-2 p-3">
                {!item.is_primary ? (
                  <form method="post" action="/api/admin/media">
                    <input type="hidden" name="intent" value="primary" />
                    <input type="hidden" name="productId" value={productId} />
                    <input type="hidden" name="mediaId" value={item.id} />
                    <input type="hidden" name="returnTo" value={returnTo} />
                    <button
                      type="submit"
                      className="border border-border-strong px-3 py-1.5 text-[0.75rem] font-semibold text-content hover:bg-cream-50"
                    >
                      Make primary
                    </button>
                  </form>
                ) : null}

                <form method="post" action="/api/admin/media">
                  <input type="hidden" name="intent" value="detach" />
                  <input type="hidden" name="productId" value={productId} />
                  <input type="hidden" name="mediaId" value={item.id} />
                  <input type="hidden" name="returnTo" value={returnTo} />
                  <button
                    type="submit"
                    className="border border-danger px-3 py-1.5 text-[0.75rem] font-semibold text-danger hover:bg-danger/5"
                  >
                    Remove
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Attach an existing library image */}
      {library.length > 0 ? (
        <form method="post" action="/api/admin/media" className="mt-6 grid gap-3">
          <input type="hidden" name="intent" value="attach" />
          <input type="hidden" name="productId" value={productId} />
          <input type="hidden" name="returnTo" value={returnTo} />

          <label htmlFor="mediaId" className="text-[0.8125rem] font-semibold text-content">
            Attach an image from the library
          </label>
          <div className="flex flex-wrap gap-3">
            <select id="mediaId" name="mediaId" required className={`${inputClass} sm:flex-1`}>
              <option value="">Choose…</option>
              {library.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.original_name}
                </option>
              ))}
            </select>
            <button type="submit" className={buttonClass}>
              Attach
            </button>
          </div>
        </form>
      ) : null}

      {/* Upload straight onto this product */}
      <form
        method="post"
        action="/api/admin/media"
        encType="multipart/form-data"
        className="mt-6 grid gap-3 border-t border-border pt-5"
      >
        <input type="hidden" name="intent" value="upload" />
        <input type="hidden" name="productId" value={productId} />
        <input type="hidden" name="returnTo" value={returnTo} />

        <label htmlFor="product-file" className="text-[0.8125rem] font-semibold text-content">
          Upload a new image for this product (becomes primary)
        </label>
        <input
          id="product-file"
          name="file"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          required
          className="min-h-11 border border-border-strong bg-surface px-3 py-2 text-[0.875rem]"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            name="altEn"
            placeholder="Alt text (English)"
            maxLength={200}
            className={inputClass}
            aria-label="Alt text (English)"
          />
          <input
            name="altFr"
            placeholder="Alt text (French)"
            maxLength={200}
            className={inputClass}
            aria-label="Alt text (French)"
          />
        </div>
        <div>
          <button type="submit" className={buttonClass}>
            Upload and assign
          </button>
        </div>
      </form>
    </section>
  );
}