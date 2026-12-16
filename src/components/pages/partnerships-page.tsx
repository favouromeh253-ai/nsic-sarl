import Link from "next/link";
import type { Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, Eyebrow, GoldRule } from "@/components/layout-primitives";
import { ArrowRight } from "@/components/ui/button";

/** Business partnerships: who we want to hear from and what we bring. */
export function PartnershipsPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <>
      <PageHeader
        eyebrow={dict.partnerships.eyebrow}
        title={dict.partnerships.title}
        lead={dict.partnerships.lead}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-heading-3">{dict.partnerships.bodyTitle}</h2>
            <p className="mt-4 text-content-muted">{dict.partnerships.body}</p>
            <p className="mt-4 text-content-muted">{dict.partnerships.body2}</p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-content">
              {dict.partnerships.offersTitle}
            </h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {dict.partnerships.offers.map((offer) => (
                <li key={offer.title} className="py-4">
                  <h3 className="font-display text-[0.9375rem] font-semibold text-content">
                    {offer.title}
                  </h3>
                  <p className="mt-0.5 text-[0.9375rem] text-content-muted">{offer.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.partnerships.eyebrow}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{dict.partnerships.ctaTitle}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
            {dict.partnerships.ctaBody}
          </p>
          <Link
            href={href("contact", locale)}
            className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse underline decoration-accent-content-inverse/40 underline-offset-[6px] transition-colors hover:decoration-accent-content-inverse"
          >
            {dict.common.contactUs}
            <ArrowRight />
          </Link>
        </div>
      </Section>
    </>
  );
}
