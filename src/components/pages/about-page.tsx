import { site, type Locale } from "@/lib/site";
import { href } from "@/i18n/routing";
import type { Dictionary } from "@/i18n";
import { PageHeader, Section, SectionIntro } from "@/components/layout-primitives";
import { BrandPlate } from "@/components/ui/brand-visual";
import { CtaBand } from "@/components/ui/cta-band";
import { ScrollStory } from "@/components/motion/scroll-story";

/**
 * About NSIC.
 *
 * Four movements: who we are, the verified company identity, the approved
 * wording (slogan / tagline / motto) and the values behind them. Every fact is
 * reproduced from src/lib/site.ts — nothing here is embellished.
 */
export function AboutPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const identity = [
    { label: dict.about.identityLegalName, value: site.legalName },
    { label: dict.about.identityBrand, value: site.shortName },
    { label: dict.about.identityRccm, value: site.registration.rccm },
    { label: dict.about.identityNiu, value: site.registration.niu },
    { label: dict.about.identityLocation, value: dict.about.identityLocationValue },
    { label: dict.about.identityRegistry, value: dict.about.identityRegistryValue },
  ];

  return (
    <>
      <PageHeader
        index="01 / 08"
        scene="orbit"
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        lead={dict.about.lead}
        aside={<BrandPlate caption={site.motto} className="min-h-[20rem]" />}
      />

      <Section tone="light" id="about-company">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <SectionIntro title={dict.about.whoTitle} />
            <p className="mt-8 text-lead text-content">{dict.about.whoBody}</p>
            <p className="mt-5 max-w-2xl text-content-muted">{dict.about.whoBody2}</p>
          </div>

          <aside aria-labelledby="company-identity" className="panel self-start p-6 sm:p-8">
            <h2
              id="company-identity"
              className="text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase"
            >
              {dict.about.identityTitle}
            </h2>
            <dl className="mt-5 divide-y divide-border border-t border-border">
              {identity.map((row) => (
                <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="text-[0.75rem] font-semibold tracking-[0.08em] text-content-muted uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-[0.9375rem] text-content">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>

      <Section tone="raised" id="about-wording">
        <SectionIntro title={dict.about.linesTitle} lead={dict.about.valuesBody} />

        <dl className="mt-10 grid gap-px border border-border bg-border lg:grid-cols-3">
          {[
            { term: dict.about.linesSlogan, value: site.slogan },
            { term: dict.about.linesTagline, value: site.tagline },
            { term: dict.about.linesMotto, value: site.motto },
          ].map((line) => (
            <div key={line.term} className="bg-surface p-6 sm:p-8">
              <dt className="text-[0.6875rem] tracking-[0.16em] text-content-muted uppercase">
                {line.term}
              </dt>
              <dd className="text-heading-3 mt-4 text-content">{line.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

        <Section tone="light" id="about-values">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionIntro title={dict.about.valuesTitle} />

            <ScrollStory>
              <ol
                data-story="rows"
                className="grid gap-px border border-border bg-border"
              >
                {dict.about.values.map((value, index) => (
                  <li key={value.title} className="grid gap-4 bg-surface p-6 sm:grid-cols-[3.5rem_1fr] sm:gap-8 sm:p-8">
                    <span className="index-numeral text-accent-content">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-content">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-content-muted">{value.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </ScrollStory>
          </div>
        </Section>

      <CtaBand
        eyebrow={dict.about.linesSlogan}
        title={dict.about.ctaTitle}
        body={dict.about.ctaBody}
        actions={[
          { href: href("contact", locale), label: dict.common.contactUs },
          { href: href("quote", locale), label: dict.common.requestQuote, kind: "ghost" },
        ]}
      />
    </>
  );
}
