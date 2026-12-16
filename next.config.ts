import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Turbopack infers its workspace root from the nearest lockfile. Without an
 * explicit root it can walk up into the user's home directory, which is both
 * slow and incorrect. Pin it to this project.
 */
const projectRoot = dirname(fileURLToPath(import.meta.url));

/**
 * Baseline hardening. Security headers are intentionally conservative:
 * the site ships no third-party scripts, so the policy can stay tight.
 * A nonce-based CSP is introduced in the milestone that adds forms/auth.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  turbopack: { root: projectRoot },
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,

  // The official logo and product photography are supplied assets, not
  // third-party images, so no remote image hosts are allow-listed yet.
  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Belt and braces: the dashboard and API are never indexable.
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
