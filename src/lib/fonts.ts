import { Archivo, Source_Sans_3 } from "next/font/google";

/**
 * Self-hosted fonts (next/font downloads and serves them from the site's own
 * origin — no third-party request at runtime).
 *
 * Archivo  : engineered, tight display face for headings.
 * Source Sans 3 : calm, highly legible body face.
 * See docs/design-direction.md §4.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-archivo",
});

export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-source-sans",
});
