import { SITE_URL } from "@/lib/seo";

/** /robots.txt: every page may be indexed; points search engines to the sitemap. */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
