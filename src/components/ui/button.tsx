import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Small shared UI primitives. Kept as plain Server Components with no runtime
 * library: a button is a styled link or button, nothing more.
 */

type Variant = "primary" | "accent" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-display font-semibold tracking-[0.01em] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out-quiet)] focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-12 px-6 text-base",
};

const variants: Record<Variant, string> = {
  primary: "bg-action text-action-content hover:bg-action-hover",
  // Gold fill with ink text: 9.90:1. Never cream text on gold (1.76:1).
  accent: "bg-accent text-ink-900 hover:bg-gold-400",
  outline:
    "border border-border-strong text-content hover:border-content hover:bg-cream-50",
  ghost: "text-content hover:text-green-700",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md"): string {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "children">;

/** A navigational call to action. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  children,
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${buttonClass(variant, size)} ${className ?? ""}`} {...rest}>
      {children}
    </Link>
  );
}

/** A gold arrow used inside links and cards. Decorative (aria-hidden). */
export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
    >
      <path d="M2.5 8h11M9.5 4l4 4-4 4" strokeLinecap="square" />
    </svg>
  );
}
