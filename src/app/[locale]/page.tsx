import type { Metadata } from "next";
import Link from "next/link";
import { site, type Locale } from "@/lib/site";
import { href, isLocale } from "@/i18n/routing";
import { getDictionary } from "@/i18n/index";
import { catalogue } from "@/lib/catalogue";
import { catalogueStats } from "@/lib/catalogue-query";
import {
  Section,
  Eyebrow,
  GoldRule,
  SectionIntro,
} from "@/components/layout-primitives";
import { ButtonLink, ArrowRight } from "@/components/ui/button";

export const metadata: Metadata = {
  title: { absolute: `${site.shortName} — ${site.slogan}` },
  description: site.tagline,
  alternates: {
    canonical: href("home", "en"),
    languages: { en: href("home", "en"), fr: href("home", "fr") },
  },
};

export default async function HomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale: Locale = raw;
  const dict = getDictionary(locale);

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden bg-surface-inverse text-content-inverse">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "radial-gradient(60rem 32rem at 12% -10%, var(--color-green-600), transparent 70%)",
          }}
        />
        <div className="container-page relative grid gap-14 py-24 sm:py-32 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div>
            <Eyebrow tone="dark">{dict.home.eyebrow}</Eyebrow>
            <h1 className="text-display-1 mt-5 max-w-[18ch]">{dict.home.title}</h1>
            <GoldRule className="mt-8" />
            <p className="text-lead mt-8 max-w-xl text-content-inverse-muted">
              {dict.home.lead}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={href("quote", locale)} variant="accent" size="lg">
                {dict.home.primaryCta}
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={href("products", locale)} variant="outline" size="lg">
                {dict.home.secondaryCta}
                <ArrowRight />
              </ButtonLink>
            </div>
            <p className="mt-8 text-[0.75rem] tracking-[0.12em] text-content-inverse-muted/80 uppercase">
              {dict.home.heroFootnote}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-px border border-border-inverse bg-border-inverse">
            {[
              { value: catalogueStats.categories, label: dict.products.eyebrow },
              { value: catalogueStats.groups, label: dict.common.groups },
              { value: catalogueStats.products, label: dict.common.products },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface-inverse px-4 py-6 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-semibold text-accent-content-inverse">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-[0.6875rem] tracking-[0.1em] text-content-inverse-muted uppercase">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* --------------------------------------------------------------- intro */}
      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionIntro eyebrow={dict.home.introEyebrow} title={dict.home.introTitle} />
          <div className="max-w-2xl">
            <p className="text-content-muted">{dict.home.introBody}</p>
            <p className="mt-4 text-content-muted">{dict.home.introBody2}</p>
            <Link
              href={href("about", locale)}
              className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-action underline decoration-border-strong decoration-1 underline-offset-[6px] transition-colors hover:text-action-hover hover:decoration-accent"
            >
              {dict.home.introLink}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------------- supply */}
      <Section tone="raised">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro
            eyebrow={dict.home.supplyEyebrow}
            title={dict.home.supplyTitle}
            lead={dict.home.supplyLead}
          />
          <Link
            href={href("products", locale)}
            className="inline-flex items-center gap-2 font-display font-semibold text-action transition-colors hover:text-action-hover"
          >
            {dict.common.viewAll}
            <ArrowRight />
          </Link>
        </div>

        <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {catalogue.map((category, index) => {
            const count = category.groups.reduce(
              (total, group) => total + group.products.length,
              0,
            );
            return (
              <li key={category.slug} className="bg-surface-raised">
                <Link
                  href={`${href("products", locale)}/${category.slug}`}
                  className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:bg-cream-50 sm:p-8"
                >
                  <div>
                    <span className="font-display text-[0.6875rem] tracking-[0.14em] text-accent-content">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-heading-3 mt-3 text-content group-hover:text-green-700">
                      {category.name[locale]}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] text-content-muted">
                      {
                        dict.products.categoryIntro[
                          category.slug as keyof typeof dict.products.categoryIntro
                        ]
                      }
                    </p>
                  </div>
                  <span className="flex items-center justify-between border-t border-border pt-4 text-[0.8125rem] text-content-muted">
                    {count} {count === 1 ? dict.common.product : dict.common.products}
                    <ArrowRight className="text-accent-content transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}

          <li className="flex flex-col justify-between gap-6 bg-surface-inverse p-6 text-content-inverse sm:p-8">
            <p className="text-[0.9375rem] text-content-inverse-muted">
              {dict.home.partnershipBody}
            </p>
            <Link
              href={href("partnerships", locale)}
              className="inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse"
            >
              {dict.home.partnershipLink}
              <ArrowRight />
            </Link>
          </li>
        </ul>
      </Section>

      {/* ---------------------------------------------------------- industries */}
      <Section tone="light">
        <SectionIntro
          eyebrow={dict.home.industriesEyebrow}
          title={dict.home.industriesTitle}
          lead={dict.home.industriesLead}
        />
        <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {catalogue.slice(0, 4).map((category, index) => (
            <li key={category.slug} className="border-t border-border-strong pt-5">
              <span className="font-display text-[0.6875rem] tracking-[0.14em] text-accent-content">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-content">
                {category.name[locale]}
              </h3>
              <p className="mt-2 text-[0.9375rem] text-content-muted">
                {category.groups.length} {dict.common.groups}
              </p>
            </li>
          ))}
        </ul>
        <Link
          href={href("industries", locale)}
          className="mt-10 inline-flex items-center gap-2 font-display font-semibold text-action transition-colors hover:text-action-hover"
        >
          {dict.home.industriesLink}
          <ArrowRight />
        </Link>
      </Section>

      {/* ------------------------------------------------------------ services */}
      <Section tone="raised">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionIntro
            eyebrow={dict.home.servicesEyebrow}
            title={dict.home.servicesTitle}
            lead={dict.home.servicesLead}
          />
          <ol className="divide-y divide-border border-y border-border">
            {dict.services.process.map((step) => (
              <li key={step.step} className="flex gap-5 py-5">
                <span className="font-display text-[0.8125rem] font-semibold text-accent-content tabular-nums">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-content">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[0.9375rem] text-content-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Link
          href={href("services", locale)}
          className="mt-10 inline-flex items-center gap-2 font-display font-semibold text-action transition-colors hover:text-action-hover"
        >
          {dict.home.servicesLink}
          <ArrowRight />
        </Link>
      </Section>

      {/* ------------------------------------------------------------- quality */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <Eyebrow tone="dark">{dict.home.qualityEyebrow}</Eyebrow>
            <h2 className="text-heading-3 mt-3">{dict.home.qualityTitle}</h2>
            <GoldRule className="mt-6" />
            <p className="text-lead mt-6 max-w-xl text-content-inverse-muted">
              {dict.home.qualityBody}
            </p>
            <Link
              href={href("quality", locale)}
              className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse underline decoration-accent-content-inverse/40 underline-offset-[6px] transition-colors hover:decoration-accent-content-inverse"
            >
              {dict.home.qualityLink}
              <ArrowRight />
            </Link>
          </div>
          <ul className="grid gap-4 self-start border border-border-inverse p-6 sm:grid-cols-2 lg:grid-cols-1">
            {dict.quality.docs.map((doc) => (
              <li key={doc.title} className="border-l border-border-accent pl-4">
                <h3 className="font-display text-[0.9375rem] font-semibold text-content-inverse">
                  {doc.title}
                </h3>
                <p className="mt-1 text-[0.875rem] text-content-inverse-muted">
                  {doc.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ----------------------------------------------------------------- cta */}
      <Section tone="light">
        <div className="grid items-center gap-10 border border-border-strong bg-surface-raised p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-display-2 text-content">{dict.home.ctaTitle}</h2>
            <p className="mt-4 text-lead text-content-muted max-w-xl">
              {dict.home.ctaBody}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink href={href("quote", locale)} variant="primary" size="lg">
              {dict.common.requestQuote}
              <ArrowRight />
            </ButtonLink>
            <ButtonLink href={href("contact", locale)} variant="outline" size="lg">
              {dict.home.ctaCall}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
