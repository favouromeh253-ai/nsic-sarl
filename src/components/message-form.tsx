"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n";

/**
 * Public enquiry form: a real POST to /api/enquiries. The server validates,
 * stores the row and redirects back with a reference. Client-side validation is
 * a convenience only; no success state appears until the server accepts.
 */

export type FieldSpec = {
  readonly name: string;
  readonly label: string;
  readonly type: "text" | "email" | "tel" | "textarea";
  readonly required?: boolean;
  readonly placeholder?: string;
  readonly wide?: boolean;
};

function validate(fields: readonly FieldSpec[], values: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const field of fields) {
    const value = values[field.name]?.trim() ?? "";
    if (field.required && !value) {
      errors[field.name] = "required";
    } else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors[field.name] = "email";
    }
  }
  return errors;
}

export function MessageForm({
  prefix,
  dict,
  fields,
  kind,
  locale,
  returnTo,
  submitLabel,
  note,
  prefillFromQuery = false,
}: {
  prefix: string;
  dict: Dictionary;
  fields: readonly FieldSpec[];
  kind: "contact" | "quotation";
  locale: "en" | "fr";
  returnTo: string;
  submitLabel: string;
  note: string;
  /** Pre-fill a field from `?<fieldName>=…` (used by the product pages). */
  prefillFromQuery?: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const prefillDone = useRef(false);
  const errorCount = Object.keys(errors).length;

  useEffect(() => {
    if (!prefillFromQuery || prefillDone.current) return;
    prefillDone.current = true;

    const params = new URLSearchParams(window.location.search);
    setValues((prev) => {
      let next: Record<string, string> | null = null;
      for (const field of fields) {
        const incoming = params.get(field.name)?.trim().slice(0, 300);
        if (!incoming || prev[field.name]) continue;
        next ??= { ...prev };
        next[field.name] = incoming;
      }
      return next ?? prev;
    });
  }, [fields, prefillFromQuery]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    setAttempted(true);
    const nextErrors = validate(fields, values);
    setErrors(nextErrors);
    // Only block the native POST when the client finds a problem; otherwise the
    // server remains the authority.
    if (Object.keys(nextErrors).length > 0) event.preventDefault();
  }

  return (
    <form
      id="enquiry-form"
      method="post"
      action="/api/enquiries"
      onSubmit={handleSubmit}
      className="grid gap-5"
    >
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="returnTo" value={returnTo} />

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${prefix}-website`}>Website</label>
        <input
          id={`${prefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {attempted && errorCount > 0 ? (
        <p
          role="alert"
          className="border border-danger/40 bg-danger/5 px-4 py-3 text-[0.875rem] text-danger"
        >
          {dict.form.errorSummary}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `${prefix}-${field.name}`;
          const errorId = `${id}-error`;
          const shared = {
            id,
            name: field.name,
            value: values[field.name] ?? "",
            placeholder: field.placeholder,
            onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
              setValues((prev) => ({ ...prev, [field.name]: event.target.value })),
            "aria-invalid": errors[field.name] ? true : undefined,
            "aria-describedby": errors[field.name] ? errorId : undefined,
          } as const;

          return (
            <div
              key={field.name}
              className={`flex flex-col gap-1.5 ${field.wide ? "sm:col-span-2" : ""}`}
            >
              <label htmlFor={id} className="text-[0.8125rem] font-semibold text-content">
                {field.label}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  {...shared}
                  rows={5}
                  className="border border-border-strong bg-surface-raised px-3 py-2 text-[0.9375rem] text-content focus:border-action"
                />
              ) : (
                <input
                  {...shared}
                  type={field.type}
                  className="min-h-11 border border-border-strong bg-surface-raised px-3 text-[0.9375rem] text-content focus:border-action"
                />
              )}

              {errors[field.name] ? (
                <span id={errorId} role="alert" className="text-[0.75rem] text-danger">
                  {errors[field.name] === "email"
                    ? dict.form.errorEmail
                    : dict.form.errorRequired}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center gap-2 bg-action px-6 py-4 font-display font-semibold text-action-content transition-colors hover:bg-action-hover"
      >
        {submitLabel}
      </button>

      <p className="text-[0.8125rem] text-content-muted">{note}</p>
    </form>
  );
}
