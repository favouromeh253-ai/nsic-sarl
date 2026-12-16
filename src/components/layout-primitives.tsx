import type { ReactNode } from "react";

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
  as: Tag = "section",
}: {
  tone?: Tone;
  id?: string;
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "footer" | "header" | "aside";
}) {
  return (
    <Tag
      id={id}
      className={`${toneClass[tone]} py-[var(--spacing-section)] ${className ?? ""}`}
    >
      <div className="container-page">{children}</div>
    </Tag>
  );
}

/** Inner content column, for use inside a bare band (hero, CTA). */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`container-page ${className ?? ""}`}>{children}</div>;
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
      className={`text-eyebrow font-display font-semibold tracking-[0.14em] uppercase ${
        tone === "dark" ? "text-accent-content-inverse" : "text-accent-content"
      }`}
    >
      {children}
    </p>
  );
}

/** The signature gold rule. Decorative only. */
export function GoldRule({ className }: { className?: string }) {
  return <div aria-hidden="true" className={`rule-gold w-16 ${className ?? ""}`} />;
}

/** Consistent page heading block for inner pages. */
export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="bg-surface-inverse text-content-inverse">
      <div className="container-page py-20 sm:py-28">
        <div className="max-w-3xl">
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="text-display-2 mt-4">{title}</h1>
          <GoldRule className="mt-6" />
          {lead ? (
            <p className="text-lead text-content-inverse-muted mt-6 max-w-2xl">{lead}</p>
          ) : null}
        </div>
      </div>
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
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className ?? ""}`}>
      {eyebrow ? <Eyebrow tone={tone === "dark" ? "dark" : "light"}>{eyebrow}</Eyebrow> : null}
      <h2 className="text-heading-3 mt-3">{title}</h2>
      {lead ? (
        <p
          className={`text-lead mt-4 ${
            tone === "dark" ? "text-content-inverse-muted" : "text-content-muted"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
