"use client";

import { useMemo, useState } from "react";
import { site, whatsappHref } from "@/lib/site";
import type { Dictionary } from "@/i18n";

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
    } else if (
      field.type === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      errors[field.name] = "email";
    }
  }
  return errors;
}

export function MessageForm({
  prefix,
  dict,
  fields,
  subject,
  submitLabel,
  sentTitle,
  sentBody,
  editLabel,
  note,
}: {
  prefix: string;
  dict: Dictionary;
  fields: readonly FieldSpec[];
  subject: string;
  submitLabel: string;
  sentTitle: string;
  sentBody: string;
  editLabel: string;
  note: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState<string | null>(null);

  const body = useMemo(() => {
    const lines = fields
      .map((field) => ({ field, value: values[field.name]?.trim() ?? "" }))
      .filter(({ value }) => value.length > 0)
      .map(({ field, value }) => `${field.label}: ${value}`);
    return `${subject}\n\n${lines.join("\n")}\n`;
  }, [fields, subject, values]);

  const mailHref = `mailto:${site.contact.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
  const waHref = `${whatsappHref()}?text=${encodeURIComponent(body)}`;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setPrepared(body);
  }

  if (prepared) {
    return (
      <div className="border border-border-strong bg-surface-raised p-6 sm:p-8">
        <h3 className="font-display text-lg font-semibold text-content">{sentTitle}</h3>
        <p className="mt-2 text-[0.9375rem] text-content-muted">{sentBody}</p>
        <pre className="mt-5 max-h-64 overflow-auto border border-border bg-surface p-4 text-[0.8125rem] whitespace-pre-wrap text-content">
          {prepared}
        </pre>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailHref}
            className="inline-flex items-center gap-2 bg-action px-5 py-3 font-display text-[0.9375rem] font-semibold text-action-content hover:bg-action-hover"
          >
            {dict.contact.sendEmail}
          </a>
          <a
            href={waHref}
            rel="noopener noreferrer"
            target="_blank"
            className="inline-flex items-center gap-2 border border-border-strong px-5 py-3 font-display text-[0.9375rem] font-semibold text-content hover:bg-cream-50"
          >
            {dict.contact.sendWhatsapp}
          </a>
          <button
            type="button"
            onClick={() => setPrepared(null)}
            className="px-4 py-3 text-[0.875rem] text-content-muted underline underline-offset-2 hover:text-action"
          >
            {editLabel}
          </button>
        </div>
      </div>
    );
  }


  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `${prefix}-${field.name}`;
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
                  id={id}
                  name={field.name}
                  rows={5}
                  value={values[field.name] ?? ""}
                  placeholder={field.placeholder}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                  }
                  aria-invalid={errors[field.name] ? true : undefined}
                  className="border border-border-strong bg-surface-raised px-3 py-2 text-[0.9375rem] text-content focus:border-action"
                />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type}
                  value={values[field.name] ?? ""}
                  placeholder={field.placeholder}
                  onChange={(event) =>
                    setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
                  }
                  aria-invalid={errors[field.name] ? true : undefined}
                  className="min-h-11 border border-border-strong bg-surface-raised px-3 text-[0.9375rem] text-content focus:border-action"
                />
              )}
              {errors[field.name] ? (
                <span role="alert" className="text-[0.75rem] text-danger">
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
        className="inline-flex items-center justify-center gap-2 bg-action px-6 py-4 font-display font-semibold text-action-content transition-colors hover:bg-action-hover"
      >
        {submitLabel}
      </button>
      <p className="text-[0.8125rem] text-content-muted">{note}</p>
    </form>
  );
}

