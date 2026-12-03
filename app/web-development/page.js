import ServicePage from "@/components/services/ServicePage";
import { serviceBySlug } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = serviceBySlug("web-development");

/** Own title, description, keywords and canonical link; the share image comes from opengraph-image.js. */
export const metadata = pageMetadata({
  title: service.seoTitle,
  description: service.metaDescription,
  keywords: service.keywords,
  path: "/web-development",
  image: null,
});

export default function Page() {
  return <ServicePage service={service} />;
}
