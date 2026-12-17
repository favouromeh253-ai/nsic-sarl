import Link from "next/link";
import { Suspense } from "react";
import { site, telHref, whatsappHref } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";
import { MessageForm, type FieldSpec } from "@/components/message-form";
import { EnquiryStatus } from "@/components/enquiry-status";

/**
 * Request a quotation.
 *
 * The form persists a quotation *request*. It never claims a quotation has
 * been issued — that happens after a person reviews the request.
 */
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
      <PageHeader
        index="02 / 08"
        scene="weave"
        eyebrow={dict.quote.eyebrow}
        title={dict.quote.title}
        lead={dict.quote.lead}
      />

      <Section tone="light">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div className="panel p-6 sm:p-8 lg:p-10">
            <Eyebrow>{dict.quote.eyebrow}</Eyebrow>

            <div className="mt-7">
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
            </div>
          </div>

          <aside className="self-start border-t border-border-strong pt-6">
            <h2 className="font-display text-lg font-semibold text-content">
              {dict.quote.sidebarTitle}
            </h2>
            <p className="mt-3 text-[0.9375rem] text-content-muted">
              {dict.quote.sidebarBody}
            </p>

            <ul className="mt-6 space-y-3 border-t border-border pt-5 text-[0.9375rem]">
              {site.contact.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={telHref(phone)}
                    className="font-display font-semibold text-content tabular-nums transition-colors hover:text-action"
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
                  className="link-edge font-display text-[0.9375rem] font-semibold text-action hover:text-action-hover"
                >
                  {dict.common.whatsapp} · {site.contact.whatsapp}
                </a>
              </li>
            </ul>

            <p className="mt-8 border-t border-border pt-5 text-[0.875rem] text-content-muted">
              {dict.quote.categoriesHint}
            </p>
            <Link
              href={href("products", locale)}
              className="link-edge mt-3 font-display text-[0.875rem] font-semibold text-action hover:text-action-hover"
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
