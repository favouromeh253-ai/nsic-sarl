import type { Metadata } from "next";
import Link from "next/link";
import { site, type Locale } from "@/lib/site";
import { href, isLocale } from "@/i18n/routing";
import { getDictionary } from "@/i18n/index";
import { loadCatalogue } from "@/lib/catalogue-source";
import { Section, Eyebrow, GoldRule, SectionIntro, Stat } from "@/components/layout-primitives";
import { ButtonLink, ArrowRight } from "@/components/ui/button";
import { BrandPlateLight } from "@/components/ui/brand-visual";
import { HeroStage } from "@/components/three/hero-stage";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: { absolute: `${site.shortName} — ${site.slogan}` },
  description: site.tagline,
  alternates: {
    canonical: href("home", "en"),
    languages: { en: href("home", "en"), fr: href("home", "fr") },
  },
};

// Catalogue edits made in the dashboard reach the home page within a minute.
export const revalidate = 60;

export default async function HomePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return null;
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const catalogue = await loadCatalogue();

  const groupCount = catalogue.reduce((total, category) => total + category.groups.length, 0);
  const productCount = catalogue.reduce(
    (total, category) =>
      total + category.groups.reduce((sum, group) => sum + group.products.length, 0),
    0,
  );

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-surface-inverse text-content-inverse">
        <HeroStage />

        <div className="container-wide relative py-24 sm:py-28">
          <div className="max-w-3xl">
            <div className="rise-in flex items-center gap-4">
              <span className="index-numeral text-content-inverse-muted">01</span>
              <Eyebrow tone="dark">{dict.home.eyebrow}</Eyebrow>
            </div>

            <h1 className="rise-in text-display-1 mt-7 max-w-[15ch]" style={{ animationDelay: "90ms" }}>
              {dict.home.title}
            </h1>

            <div className="rise-in" style={{ animationDelay: "180ms" }}>
              <GoldRule className="mt-9" />
            </div>

            <p
              className="rise-in text-lead mt-8 max-w-xl text-content-inverse-muted"
              style={{ animationDelay: "240ms" }}
            >
              {dict.home.lead}
            </p>

            <div
              className="rise-in mt-11 flex flex-wrap gap-3"
              style={{ animationDelay: "320ms" }}
            >
              <ButtonLink href={href("quote", locale)} variant="accent" size="lg">
                {dict.home.primaryCta}
                <ArrowRight />
              </ButtonLink>
              <ButtonLink href={href("products", locale)} variant="inverse" size="lg">
                {dict.home.secondaryCta}
                <ArrowRight />
              </ButtonLink>
            </div>

            <p
              className="rise-in mt-10 flex items-center gap-3 text-[0.6875rem] tracking-[0.16em] text-content-inverse-muted/80 uppercase"
              style={{ animationDelay: "400ms" }}
            >
              <span aria-hidden="true" className="inline-block h-px w-6 bg-accent/60" />
              {dict.home.heroFootnote}
            </p>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-content-inverse-muted md:flex"
        >
          <span className="text-[0.625rem] tracking-[0.2em] uppercase">scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-accent/70 to-transparent" />
        </div>
      </section>

      {/* ---------------------------------------------------------- proof strip */}
      <section className="border-b border-border bg-surface">
        <dl className="container-page grid gap-8 py-11 sm:grid-cols-3">
          <Stat tone="light" value={catalogue.length} label={dict.products.categoryLabel} />
          <Stat tone="light" value={groupCount} label={dict.common.groups} />
          <Stat tone="light" value={productCount} label={dict.common.products} />
        </dl>
      </section>

      {/* --------------------------------------------------------------- intro */}
      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <SectionIntro eyebrow={dict.home.introEyebrow} title={dict.home.introTitle} />
          <div className="max-w-2xl lg:pt-3">
            <p className="text-lead text-content">{dict.home.introBody}</p>
            <p className="mt-5 text-content-muted">{dict.home.introBody2}</p>
            <Link
              href={href("about", locale)}
              className="link-edge mt-9 font-display font-semibold text-action hover:text-action-hover"
            >
              {dict.home.introLink}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------------- catalogue index */}
      <Section tone="raised">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro
            eyebrow={dict.home.supplyEyebrow}
            title={dict.home.supplyTitle}
            lead={dict.home.supplyLead}
          />
          <Link
            href={href("products", locale)}
            className="link-edge font-display font-semibold text-action hover:text-action-hover"
          >
            {dict.common.viewAll}
            <ArrowRight />
          </Link>
        </div>

        <Reveal>
          <ul className="mt-12 border-t border-border-strong">
            {catalogue.map((category, index) => {
            const count = category.groups.reduce(
              (total, group) => total + group.products.length,
              0,
            );
            return (
              <li key={category.slug} className="border-b border-border">
                <Link
                  href={`${href("products", locale)}/${category.slug}`}
                  className="group grid gap-4 py-7 transition-colors hover:bg-surface sm:grid-cols-[3.5rem_1fr_auto] sm:items-baseline sm:gap-8"
                >
                  <span className="index-numeral text-accent-content">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <h3 className="text-heading-3 text-content transition-colors group-hover:text-green-700">
                      {category.name[locale]}
                    </h3>
                    <p className="mt-2 max-w-2xl text-[0.9375rem] text-content-muted">
                      {
                        dict.products.categoryIntro[
                          category.slug as keyof typeof dict.products.categoryIntro
                        ]
                      }
                    </p>
                  </div>

                  <span className="flex items-center gap-4 text-[0.8125rem] text-content-muted sm:justify-end">
                    {count} {count === 1 ? dict.common.product : dict.common.products}
                    <ArrowRight className="text-accent-content transition-transform duration-[var(--duration-base)] group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
          </ul>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border border-border bg-surface p-6 sm:p-8">
          <p className="max-w-xl text-[0.9375rem] text-content-muted">
            {dict.home.partnershipBody}
          </p>
          <Link
            href={href("partnerships", locale)}
            className="link-edge font-display font-semibold text-action hover:text-action-hover"
          >
            {dict.home.partnershipLink}
            <ArrowRight />
          </Link>
        </div>
      </Section>

      {/* ---------------------------------------------------------- industries */}
      <Section tone="light">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro
            eyebrow={dict.home.industriesEyebrow}
            title={dict.home.industriesTitle}
            lead={dict.home.industriesLead}
          />
          <Link
            href={href("industries", locale)}
            className="link-edge font-display font-semibold text-action hover:text-action-hover"
          >
            {dict.home.industriesLink}
            <ArrowRight />
          </Link>
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-4">
          {catalogue.slice(0, 4).map((category, index) => (
            <li
              key={category.slug}
              className="border-t border-border-strong py-6 transition-colors hover:border-accent"
            >
              <span className="index-numeral text-accent-content">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg leading-snug font-semibold text-content">
                {category.name[locale]}
              </h3>
              <p className="mt-2 text-[0.875rem] text-content-muted">
                {category.groups.length} {dict.common.groups}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------------------------- process */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionIntro
              tone="dark"
              eyebrow={dict.home.servicesEyebrow}
              title={dict.home.servicesTitle}
              lead={dict.home.servicesLead}
            />
            <Link
              href={href("services", locale)}
              className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-accent-content-inverse underline decoration-accent-content-inverse/40 underline-offset-[6px] hover:decoration-accent-content-inverse"
            >
              {dict.home.servicesLink}
              <ArrowRight />
            </Link>
          </div>

          <ol className="grid gap-px border border-border-inverse bg-border-inverse sm:grid-cols-2">
            {dict.services.process.map((step) => (
              <li key={step.step} className="bg-surface-inverse p-6">
                <span className="index-numeral text-accent-content-inverse">{step.step}</span>
                <h3 className="mt-3 font-display text-base font-semibold text-content-inverse">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[0.9375rem] text-content-inverse-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ------------------------------------------------------------- quality */}
      <Section tone="raised">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <SectionIntro
              eyebrow={dict.home.qualityEyebrow}
              title={dict.home.qualityTitle}
              lead={dict.home.qualityBody}
            />
            <Link
              href={href("quality", locale)}
              className="link-edge mt-9 font-display font-semibold text-action hover:text-action-hover"
            >
              {dict.home.qualityLink}
              <ArrowRight />
            </Link>

            <dl className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2">
              {dict.quality.docs.map((doc, index) => (
                <div key={doc.title} className="bg-surface p-5">
                  <dt className="flex items-baseline gap-3">
                    <span className="index-numeral text-accent-content">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[0.9375rem] font-semibold text-content">
                      {doc.title}
                    </span>
                  </dt>
                  <dd className="mt-1.5 text-[0.875rem] text-content-muted">{doc.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <BrandPlateLight
            index="NSIC"
            caption={dict.home.partnershipTitle}
            className="hidden min-h-[26rem] lg:block"
          />
        </div>
      </Section>

      {/* ----------------------------------------------------------------- cta */}
      <Section tone="light" spacing="tight">
        <div className="relative overflow-hidden border border-border-strong bg-surface-raised p-8 sm:p-12 lg:p-16">
          <div aria-hidden="true" className="pattern-grid-light absolute inset-0 opacity-70" />
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-16 w-px bg-border-accent"
          />
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 h-px w-16 bg-border-accent"
          />

          <div className="relative grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <Eyebrow>{dict.quote.eyebrow}</Eyebrow>
              <h2 className="text-display-3 mt-5 max-w-[22ch]">{dict.home.ctaTitle}</h2>
              <p className="text-lead mt-6 max-w-xl text-content-muted">{dict.home.ctaBody}</p>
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
        </div>
      </Section>
    </>
  );
}

