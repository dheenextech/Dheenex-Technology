import { SITE_URL } from "@/lib/seo";

import { SERVICES } from "@/data/services";
import { fetchJobs } from "@/lib/careers";

/**
 * /sitemap.xml: the public pages. Service pages come from data/services.js and open job posts from DheeneX One
 * (refreshed every minute); add other new pages here.
 */
export const revalidate = 60;

const PAGES = [
  ["/", 1, "weekly"],
  ["/about", 0.9, "monthly"],
  ["/services", 0.9, "monthly"],
  ...SERVICES.map((s) => [`/${s.slug}`, 0.9, "monthly"]),
  ["/dheenex-one", 0.9, "weekly"],
  ["/careers", 0.7, "weekly"],
  ["/dheenex-one/support", 0.5, "monthly"],
  ["/dheenex-one/help", 0.5, "monthly"],
  ["/privacy-policy", 0.3, "yearly"],
  ["/terms-and-conditions", 0.3, "yearly"],
  ["/dheenex-one/privacy", 0.3, "yearly"],
  ["/dheenex-one/terms", 0.3, "yearly"],
];

export default async function sitemap() {
  const lastModified = new Date();
  const pages = PAGES.map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
  const jobs = (await fetchJobs()).map((job) => ({
    url: `${SITE_URL}/careers/${job.id}`,
    lastModified: new Date(job.updatedAt || job.postedAt || lastModified),
    changeFrequency: "weekly",
    priority: 0.6,
  }));
  return [...pages, ...jobs];
}
