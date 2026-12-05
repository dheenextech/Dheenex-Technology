import { SITE_URL } from "@/lib/seo";

import { SERVICES } from "@/data/services";

/** /sitemap.xml: the public pages. Service pages come from data/services.js; add other new pages here. */
const PAGES = [
  ["/", 1, "weekly"],
  ["/about", 0.9, "monthly"],
  ["/services", 0.9, "monthly"],
  ...SERVICES.map((s) => [`/${s.slug}`, 0.9, "monthly"]),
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
