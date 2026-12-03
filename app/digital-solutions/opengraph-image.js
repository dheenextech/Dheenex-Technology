import { serviceBySlug } from "@/data/services";
import { ACCENT_COLOURS, OG_SIZE, shareImage } from "@/lib/og";

const service = serviceBySlug("digital-solutions");

export const alt = `${service.h1} | DHEENEX TECHNOLOGY`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return shareImage({ title: service.h1, subtitle: service.tagline, accent: ACCENT_COLOURS["digital-solutions"] });
}
