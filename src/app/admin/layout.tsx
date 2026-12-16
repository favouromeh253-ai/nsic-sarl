import type { Metadata } from "next";
import "../globals.css";

/**
 * Root layout for the administration area.
 *
 * `/admin` sits outside the locale segment on purpose: it is an internal tool,
 * not translated public content, so it renders its own document. Nothing here
 * is indexable.
 */

export const metadata: Metadata = {
  title: "NSIC SARL — Administration",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface text-content antialiased">{children}</body>
    </html>
  );
}
