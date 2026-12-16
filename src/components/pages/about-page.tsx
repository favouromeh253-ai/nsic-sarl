import Link from "next/link";
import { site } from "@/lib/site";
import { href } from "@/i18n/routing";
import { interpolate } from "@/i18n";
import type { Locale } from "@/lib/site";
import type { Dictionary } from "@/i18n";
import { ArrowRight } from "@/components/ui/button";
import { Eyebrow, Section, GoldRule } from "@/components/layout-primitives";

export function AboutPage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <>
      <Eyebrow>{dict.about.eyebrow}</Eyebrow>
      <h1 className="text-display-2 mt-3">{dict.about.title}</h1>
      <p className="text-lead mt-6 max-w-2xl">{dict.about.lead}</p>

      <Section tone="light" id="about-company">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-heading-3">{dict.about.whoTitle}</h2>
            <p className="mt-4 text-content-muted">{dict.about.whoBody}</p>
            <p className="mt-4 text-content-muted">{dict.about.whoBody2}</p>
          </div>
          <div className="border border-border rounded-md p-5 sm:p-8 text-sm text-content-muted">
            <dl className="space-y-3">
              <dt className="font-semibold text-content">{dict.about.identityLegalName}</dt>
              <dd className="text-sm">{site.legalName}</dd>
              <dt className="font-semibold text-content">{dict.about.identityBrand}</dt>
              <dd className="text-sm">{site.shortName}</dd>
              <dt className="font-semibold text-content">{dict.about.identityRccm}</dt>
              <dd className="text-sm">{site.registration.rccm}</dd>
              <dt className="font-semibold text-content">{dict.about.identityNiu}</dt>
              <dd className="text-sm">{site.registration.niu}</dd>
              <dt className="font-semibold text-content">{dict.about.identityLocation}</dt>
              <dd className="text-sm">{dict.about.identityLocationValue}</dd>
              <dt className="font-semibold text-content">{dict.about.identityRegistry}</dt>
              <dd className="text-sm">{dict.about.identityRegistryValue}</dd>
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="raised" id="about-wording">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-heading-3">{dict.about.linesTitle}</h2>
            <dl className="mt-4 space-y-4 text-sm text-content-muted">
              <div>
                <dt className="font-semibold text-content">{dict.about.linesSlogan}</dt>
                <dd className="text-[0.875rem] italic">{site.slogan}</dd>
              </div>
              <div>
                <dt className="font-semibold text-content">{dict.about.linesTagline}</dt>
                <dd className="text-[0.875rem]">{site.tagline}</dd>
              </div>
              <div>
                <dt className="font-semibold text-content">{dict.about.linesMotto}</dt>
                <dd className="text-[0.875rem]">{site.motto}</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="text-heading-3">{dict.about.valuesTitle}</h2>
            <p className="mt-4 text-content-muted">{dict.about.valuesBody}</p>
            <ul className="mt-6 space-y-5 text-sm text-content-muted">
              {dict.about.values.map((value) => (
                <li key={value.title}>
                  <h3 className="font-display font-semibold text-content">{value.title}</h3>
                  <p className="mt-1">{value.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="dark" id="about-registration">
        <div className="max-w-2xl">
          <Eyebrow tone="dark">{dict.about.linesSlogan}</Eyebrow>
          <h2 className="text-heading-3 mt-3">{dict.about.ctaTitle}</h2>
          <GoldRule className="mt-6" />
          <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
            {dict.about.ctaBody}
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
