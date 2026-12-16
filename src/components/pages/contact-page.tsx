import Link from "next/link";
import { site, telHref, whatsappHref } from "@/lib/site";
import { href } from "@/i18n/routing";
import { interpolate } from "@/i18n";
import type { Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";

export function ContactPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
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
            <ul className="grid gap-px border border-border bg-border divide-y">
              {site.contact.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-4 border-b border-border py-5 text-[0.9375rem] sm:p-6 last:border-b-0">
                  <a href={telHref(phone)} className="block text-content underline underline-offset-2 hover:text-action">
                    {phone}
                  </a>
                  <span className="ml-auto shrink-0 text-xs text-content-muted">
                    {dict.common.call}
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-4 border-t border-border py-5 text-[0.9375rem] sm:p-6">
                <a
                  href={whatsappHref()}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="block text-content underline underline-offset-2 hover:text-action"
                >
                  {dict.common.whatsapp} · {site.contact.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-4 border-t border-border py-5 text-[0.9375rem] sm:p-6">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="block text-content underline underline-offset-2 hover:text-action"
                >
                  {site.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-8 border border-border rounded-md bg-surface-raised p-6 sm:p-8">
              <p className="font-display text-base font-semibold text-content">{dict.contact.locationTitle}</p>
              <p className="mt-2 text-content-muted">{dict.contact.locationValue}</p>
              <p className="mt-2 text-[0.875rem] text-content-muted/90">{dict.contact.locationTitle}</p>
            </div>
          </div>

          <div>
            <h2 className="text-heading-3">{dict.contact.formTitle}</h2>
            <p className="mt-3 text-content-muted">{dict.contact.formNote}</p>
            <form
              action={href("contact", locale)}
              method="POST"
              className="mt-6 grid gap-5"
              noValidate
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-[0.8125rem] font-semibold text-content">
                    {dict.quote.stepName}
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="min-h-11 w-full border border-border-strong bg-surface-raised px-3 text-[0.9375rem] text-content focus:border-action"
                    required
                  />
                  <span className="text-[0.6875rem] text-content-muted">required</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-[0.8125rem] font-semibold text-content">
                    {dict.quote.stepEmail}
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="min-h-11 w-full border border-border-strong bg-surface-raised px-3 text-[0.9375rem] text-content focus:border-action"
                    required
                  />
                  <span className="text-[0.6875rem] text-content-muted">required</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-[0.8125rem] font-semibold text-content">
                  {dict.contact.formSubject}
                </label>
                <input
                  id="subject"
                  type="text"
                  className="min-h-11 w-full border border-border-strong bg-surface-raised px-3 text-[0.9375rem] text-content focus:border-action"
                />
                <span className="text-[0.6875rem] text-content-muted">{dict.form.optional}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-[0.8125rem] font-semibold text-content">
                  {dict.contact.formMessage}
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="min-h-[10rem] w-full border border-border-strong bg-surface-raised px-3 py-2 text-[0.9375rem] text-content focus:border-action"
                  required
                ></textarea>
                <span className="text-[0.6875rem] text-content-muted">required</span>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-action text-action-content hover:bg-action-hover font-display font-semibold tracking-[0.01em] px-6 py-4 min-h-12"
              >
                {dict.common.requestQuote}
                <ArrowRight />
              </button>
            </form>
          </div>
        </div>
      </Section>
    </>
  );
}
