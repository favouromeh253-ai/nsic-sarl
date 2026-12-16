import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * robots.txt — crawl the public site, stay out of the dashboard and API.
 * The admin area also sends `X-Robots-Tag`-equivalent meta robots: noindex.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: `${site.url.replace(/\/$/, "")}/sitemap.xml`,
    host: site.url.replace(/\/$/, ""),
  };
}
