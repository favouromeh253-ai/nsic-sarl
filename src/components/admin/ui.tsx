import type { ReactNode } from "react";

/** Small, presentational helpers shared by the admin screens. */

const NOTICES: Record<string, string> = {
  created: "Record created.",
  saved: "Changes saved.",
  deleted: "Record deleted.",
  published: "Publication state updated.",
  "status-updated": "Status updated.",
  "note-added": "Note added (internal only).",
  "media-uploaded": "Image uploaded.",
  "media-deleted": "Image deleted.",
  "media-updated": "Product images updated.",
};

const ERRORS: Record<string, string> = {
  invalid: "Please check the highlighted field and try again.",
  duplicate: "That name already exists in this category.",
  "group-mismatch": "The chosen group does not belong to the chosen category.",
  "not-found": "That record no longer exists.",
  "not-empty": "Still in use: remove or reassign its products first.",
  "in-use": "This image is still assigned to a product. Detach it first.",
  "missing-id": "No record was selected.",
  "invalid-status": "Unknown status.",
  "empty-note": "Write something before adding a note.",
  "unknown-intent": "The request could not be understood.",
  "confirm-required": "Tick the confirmation box before deleting.",
  "no-file": "Choose an image file to upload.",
  "upload-empty": "That file is empty.",
  "upload-too-large": "That image is too large (limit 5 MB).",
  "upload-unsupported": "Unsupported image type. Use JPG, PNG, WebP or AVIF.",
};

export function AdminNotice({
  notice,
  error,
}: {
  notice?: string;
  error?: string;
}) {
  if (notice && NOTICES[notice]) {
    return (
      <p
        role="status"
        className="mb-6 border border-success/40 bg-surface-raised px-4 py-3 text-[0.875rem] text-success"
      >
        {NOTICES[notice]}
      </p>
    );
  }
  if (error) {
    return (
      <p
        role="alert"
        className="mb-6 border border-danger/40 bg-danger/5 px-4 py-3 text-[0.875rem] text-danger"
      >
        {ERRORS[error] ?? "The request failed."}
      </p>
    );
  }
  return null;
}

export function AdminHeading({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
      <h1 className="text-heading-3">{title}</h1>
      {children}
    </div>
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-[0.8125rem] font-semibold text-content">
        {label}
      </label>
      {children}
      {hint ? <span className="text-[0.75rem] text-content-muted">{hint}</span> : null}
    </div>
  );
}

export const inputClass =
  "min-h-11 border border-border-strong bg-surface px-3 text-[0.9375rem] text-content focus:border-action";
export const textareaClass =
  "border border-border-strong bg-surface px-3 py-2 text-[0.9375rem] text-content focus:border-action";
export const buttonClass =
  "inline-flex min-h-11 items-center justify-center bg-action px-5 py-2 font-display text-[0.875rem] font-semibold text-action-content transition-colors hover:bg-action-hover";
export const secondaryButtonClass =
  "inline-flex min-h-10 items-center justify-center border border-border-strong px-3 py-1.5 text-[0.8125rem] font-semibold text-content hover:bg-cream-50";

export function formatUtc(value: Date): string {
  return `${value.toISOString().slice(0, 16).replace("T", " ")} UTC`;
}
