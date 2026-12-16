import Link from "next/link";
import { Suspense } from "react";
import { site, telHref, whatsappHref } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";
import { MessageForm, type FieldSpec } from "@/components/message-form";
import { EnquiryStatus } from "@/components/enquiry-status";

/** Quotation request. The form prepares a message; it never sends one itself. */
export function QuotePage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const fields: FieldSpec[] = [
    {
      name: "productInterest",
      label: dict.quote.stepProduct,
      type: "text",
      required: true,
      placeholder: dict.quote.stepProductHint,
      wide: true,
    },
    {
      name: "quantity",
      label: dict.quote.stepQuantity,
      type: "text",
      placeholder: dict.quote.stepQuantityHint,
    },
    {
      name: "packagingPreference",
      label: dict.quote.stepPackaging,
      type: "text",
      placeholder: dict.quote.stepPackagingHint,
    },
    { name: "company", label: dict.quote.stepCompany, type: "text" },
    { name: "fullName", label: dict.quote.stepName, type: "text", required: true },
    { name: "email", label: dict.quote.stepEmail, type: "email", required: true },
    { name: "phone", label: dict.quote.stepPhone, type: "tel" },
    {
      name: "message",
      label: dict.quote.stepNotes,
      type: "textarea",
      placeholder: dict.quote.stepNotesHint,
      wide: true,
    },
  ];

  return (
    <>
      <PageHeader eyebrow={dict.quote.eyebrow} title={dict.quote.title} lead={dict.quote.lead} />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Suspense fallback={null}>
            <EnquiryStatus locale={locale} />
          </Suspense>

          <MessageForm
            prefix="quote"
            dict={dict}
            fields={fields}
            kind="quotation"
            locale={locale}
            returnTo={href("quote", locale)}
            submitLabel={dict.quote.submit}
            note={dict.quote.note}
            prefillFromQuery
          />

          <aside className="self-start border border-border bg-surface-raised p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-content">
              {dict.quote.sidebarTitle}
            </h2>
            <p className="mt-2 text-[0.9375rem] text-content-muted">{dict.quote.sidebarBody}</p>
            <ul className="mt-6 space-y-3 border-t border-border pt-5 text-[0.9375rem]">
              {site.contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={telHref(phone)}
                    className="text-content underline underline-offset-2 hover:text-action"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappHref()}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-content underline underline-offset-2 hover:text-action"
                >
                  {dict.common.whatsapp} · {site.contact.whatsapp}
                </a>
              </li>
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-[0.875rem] text-content-muted">
              {dict.quote.categoriesHint}
            </p>
            <Link
              href={href("products", locale)}
              className="mt-2 inline-flex items-center gap-2 font-display text-[0.875rem] font-semibold text-action"
            >
              {dict.quote.browseCatalogue}
              <ArrowRight />
            </Link>
          </aside>
        </div>
      </Section>
    </>
  );
}
