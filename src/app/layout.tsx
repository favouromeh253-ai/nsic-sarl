import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} — ${site.tagline.en}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.tagline.fr,
  applicationName: site.shortName,
  // The favicon and Apple touch icon are file-based (`src/app/icon.png` and
  // `src/app/apple-icon.png`), generated from the client's official logo by
  // scripts/make-icons.py. Next.js picks them up automatically, so no `icons`
  // entry is needed here.
  openGraph: {
    type: "website",
    siteName: site.shortName,
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: site.url,
    title: `${site.shortName} — ${site.tagline.en}`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b2e22",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
