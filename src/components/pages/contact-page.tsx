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
        index="08 / 08"
        scene="orbit"
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.title}
        lead={dict.contact.lead}
      />

      <Section tone="light">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase">
              {dict.contact.phonesTitle}
            </h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {site.contact.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-4 py-4">
                  <a
                    href={telHref(phone)}
                    className="font-display text-lg font-semibold text-content tabular-nums transition-colors hover:text-action"
                  >
                    {phone}
                  </a>
                  <span className="ml-auto text-[0.6875rem] tracking-[0.12em] text-content-muted uppercase">
                    {dict.common.call}
                  </span>
                </li>
              ))}
              <li className="py-4">
                <a
                  href={whatsappHref()}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="link-edge font-display text-[0.9375rem] font-semibold text-action hover:text-action-hover"
                >
                  {dict.common.whatsapp} · {site.contact.whatsapp}
                </a>
              </li>
              <li className="py-4">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="link-edge font-display text-[0.9375rem] font-semibold text-action hover:text-action-hover"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>

            <dl className="mt-8 grid gap-px border border-border bg-border">
              <div className="bg-surface-raised p-6">
                <dt className="text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase">
                  {dict.contact.locationTitle}
                </dt>
                <dd className="mt-2 font-display text-base font-semibold text-content">
                  {dict.contact.locationValue}
                </dd>
              </div>
              <div className="bg-surface-raised p-6">
                <dt className="text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase">
                  {dict.contact.hoursTitle}
                </dt>
                <dd className="mt-2 text-[0.9375rem] text-content-muted">
                  {dict.contact.hoursBody}
                </dd>
              </div>
            </dl>

            <Link
              href={href("quote", locale)}
              className="link-edge mt-8 font-display font-semibold text-action hover:text-action-hover"
            >
              {dict.common.requestQuote}
              <ArrowRight />
            </Link>
          </div>

          <div className="panel p-6 sm:p-8 lg:p-10">
            <Eyebrow>{dict.contact.formTitle}</Eyebrow>
            <p className="mt-4 max-w-xl text-[0.9375rem] text-content-muted">
              {dict.contact.formNote}
            </p>

            <div className="mt-7">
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
