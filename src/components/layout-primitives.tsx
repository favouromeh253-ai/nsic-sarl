import type { ReactNode } from "react";
import { PageScene } from "@/components/three/page-scene";
import type { SceneVariant } from "@/components/three/molecule-scene";

/**
 * Page-level layout primitives. These encode the design direction once so that
 * every page shares the same rhythm, colour roles and rules.
 */

type Tone = "light" | "dark" | "tint" | "raised";

const toneClass: Record<Tone, string> = {
  light: "bg-surface text-content",
  raised: "bg-surface-raised text-content",
  tint: "bg-green-100 text-content",
  dark: "bg-surface-inverse text-content-inverse",
};

/** A full-width horizontal band with the shared vertical rhythm. */
export function Section({
  tone = "light",
  id,
  children,
  className,
  spacing = "default",
  as: Tag = "section",
}: {
  tone?: Tone;
  id?: string;
  children: ReactNode;
  className?: string;
  spacing?: "default" | "tight";
  as?: "section" | "div" | "footer" | "header" | "aside";
}) {
  const pad = spacing === "tight" ? "py-[var(--spacing-band)]" : "py-[var(--spacing-section)]";
  return (
    <Tag id={id} className={`${toneClass[tone]} ${pad} ${className ?? ""}`}>
      <div className="container-page">{children}</div>
    </Tag>
  );
}

/** Inner column for a bare band (hero, full-bleed CTA). */
export function Container({
  children,
  className,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div className={`${wide ? "container-wide" : "container-page"} ${className ?? ""}`}>
      {children}
    </div>
  );
}

/** The small uppercase label above a heading. */
export function Eyebrow({
  tone = "light",
  children,
}: {
  tone?: "light" | "dark";
  children: ReactNode;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-eyebrow font-display font-semibold tracking-[0.14em] uppercase ${
        tone === "dark" ? "text-accent-content-inverse" : "text-accent-content"
      }`}
    >
      <span aria-hidden="true" className="rule-gold inline-block w-6 shrink-0" />
      {children}
    </p>
  );
}

/** The signature gold rule. Decorative only. */
export function GoldRule({ className }: { className?: string }) {
  return <div aria-hidden="true" className={`rule-gold w-16 ${className ?? ""}`} />;
}

/**
 * Inner-page hero.
 *
 * One deliberate composition for every inner page: a deep-green band with the
 * engineering grid, the eyebrow, a large title, the gold rule and the lead.
 * `index` adds an editorial folio number; `aside` accepts a decorative plate.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  index,
  aside,
  scene,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  index?: string;
  aside?: ReactNode;
  /** 3D backdrop preset; each page picks a different one. */
  scene?: SceneVariant;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-surface-inverse text-content-inverse">
      {scene ? (
        <PageScene variant={scene} />
      ) : (
        <>
          <div aria-hidden="true" className="pattern-grid absolute inset-0 opacity-80" />
          <div
            aria-hidden="true"
            className="absolute -top-40 -left-24 h-[32rem] w-[32rem] rounded-full opacity-[0.16] blur-3xl"
            style={{
              background: "radial-gradient(circle, var(--color-green-500), transparent 65%)",
            }}
          />
        </>
      )}

      <div className="container-page relative pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div
          className={`grid gap-12 ${aside ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16" : ""}`}
        >
          <div className="max-w-3xl">
            {index ? (
              <span className="index-numeral rise-in mb-6 block text-content-inverse-muted">
                {index}
              </span>
            ) : null}
            <div className="rise-in" style={{ animationDelay: "80ms" }}>
              <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            </div>
            <h1 className="rise-in text-display-2 mt-5" style={{ animationDelay: "150ms" }}>
              {title}
            </h1>
            <div className="rise-in" style={{ animationDelay: "220ms" }}>
              <GoldRule className="mt-7" />
            </div>
            {lead ? (
              <p
                className="rise-in text-lead mt-7 max-w-2xl text-content-inverse-muted"
                style={{ animationDelay: "280ms" }}
              >
                {lead}
              </p>
            ) : null}
          </div>

          {aside ? <div className="hidden lg:block">{aside}</div> : null}
        </div>
      </div>

      <div aria-hidden="true" className="rule-inverse" />
    </header>
  );
}

/** A heading + lead pair used at the top of each section. */
export function SectionIntro({
  eyebrow,
  title,
  lead,
  tone = "light",
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className ?? ""}`}
    >
      {eyebrow ? (
        <div className={align === "center" ? "flex justify-center" : undefined}>
          <Eyebrow tone={tone === "dark" ? "dark" : "light"}>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2 className="text-display-3 mt-4">{title}</h2>
      {lead ? (
        <p
          className={`text-lead mt-5 ${
            tone === "dark" ? "text-content-inverse-muted" : "text-content-muted"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** A labelled statistic, used sparingly in hero and trust bands. */
export function Stat({
  value,
  label,
  tone = "dark",
}: {
  value: string | number;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={`border-t pt-4 ${
        tone === "dark" ? "border-border-inverse" : "border-border-strong"
      }`}
    >
      <dt
        className={`text-[0.6875rem] tracking-[0.12em] uppercase ${
          tone === "dark" ? "text-content-inverse-muted" : "text-content-muted"
        }`}
      >
        {label}
      </dt>
      <dd
        className={`mt-2 font-display font-semibold tabular-nums ${
          tone === "dark" ? "text-accent-content-inverse" : "text-content"
        }`}
        style={{ fontSize: "var(--text-stat)", lineHeight: "var(--text-stat--line-height)" }}
      >
        {value}
      </dd>
    </div>
  );
}
