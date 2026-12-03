import { SITE_URL } from "@/lib/seo";

/**
 * /robots.txt: every public page may be crawled; points search engines to the sitemap. Next.js internals and
 * share-image routes are not pages. The admin app (admin.dheenex.com) and the API have their own robots.txt.
 */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/_next/data/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
