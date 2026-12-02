import { SITE_URL } from "@/lib/seo";

/** /sitemap.xml: the public pages. Add new pages here. */
const PAGES = [
  ["/", 1, "weekly"],
  ["/dheenex-one", 0.9, "weekly"],
  ["/dheenex-one/support", 0.5, "monthly"],
  ["/dheenex-one/help", 0.5, "monthly"],
  ["/privacy-policy", 0.3, "yearly"],
  ["/terms-and-conditions", 0.3, "yearly"],
  ["/dheenex-one/privacy", 0.3, "yearly"],
  ["/dheenex-one/terms", 0.3, "yearly"],
];

export default function sitemap() {
  const lastModified = new Date();
  return PAGES.map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
