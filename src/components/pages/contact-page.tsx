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
 * Contact page.
 *
 * The message form posts to the site's own endpoint: the enquiry is stored in
 * the database and the confirmation shows only after the server accepts it.
 */
export function ContactPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const fields: FieldSpec[] = [
    { name: "fullName", label: dict.quote.stepName, type: "text", required: true },
    { name: "email", label: dict.quote.stepEmail, type: "email", required: true },
    { name: "phone", label: dict.quote.stepPhone, type: "tel" },
    { name: "subject", label: dict.contact.formSubject, type: "text", wide: true },
    {
      name: "message",
      label: dict.contact.formMessage,
      type: "textarea",
      required: true,
      wide: true,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        lead={dict.contact.lead}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <ul className="grid grid-cols-1 divide-y divide-border border-y border-border">
              {site.contact.phones.map((phone) => (
                <li
                  key={phone}
                  className="flex items-center gap-4 py-5 text-[0.9375rem]"
                >
                  <a
                    href={telHref(phone)}
                    className="block text-content underline underline-offset-2 hover:text-action"
                  >
                    {phone}
                  </a>
                  <span className="ml-auto shrink-0 text-xs text-content-muted">
                    {dict.common.call}
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-4 py-5 text-[0.9375rem]">
                <a
                  href={whatsappHref()}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="block text-content underline underline-offset-2 hover:text-action"
                >
                  {dict.common.whatsapp} · {site.contact.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-4 py-5 text-[0.9375rem]">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="block text-content underline underline-offset-2 hover:text-action"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>

            <dl className="mt-8 border border-border bg-surface-raised p-6 sm:p-8">
              <div>
                <dt className="font-display text-base font-semibold text-content">
                  {dict.contact.locationTitle}
                </dt>
                <dd className="mt-2 text-content-muted">{dict.contact.locationValue}</dd>
              </div>
              <div className="mt-6 border-t border-border pt-5">
                <dt className="font-display text-base font-semibold text-content">
                  {dict.contact.hoursTitle}
                </dt>
                <dd className="mt-2 text-[0.9375rem] text-content-muted">
                  {dict.contact.hoursBody}
                </dd>
              </div>
            </dl>

            <Link
              href={href("quote", locale)}
              className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-action underline decoration-border-strong decoration-1 underline-offset-[6px] transition-colors hover:text-action-hover hover:decoration-accent"
            >
              {dict.common.requestQuote}
              <ArrowRight />
            </Link>
          </div>

          <div>
            <Eyebrow>{dict.contact.formTitle}</Eyebrow>
            <p className="mt-3 max-w-xl text-content-muted">{dict.contact.formNote}</p>
            <div className="mt-6">
              <Suspense fallback={null}>
                <EnquiryStatus locale={locale} />
              </Suspense>
              <MessageForm
                prefix="contact"
                dict={dict}
                fields={fields}
                kind="contact"
                locale={locale}
                returnTo={href("contact", locale)}
                submitLabel={dict.contact.formTitle}
                note={dict.contact.formNote}
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
