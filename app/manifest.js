import { COMPANY } from "@/lib/seo";

/** /manifest.webmanifest: name, colours and icon when the site is added to a phone's home screen. */
export default function manifest() {
  return {
    name: COMPANY,
    short_name: "Dheenex",
    description: "Web development, mobile app development and digital solutions from Perambalur, Tamil Nadu.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1e3a8a",
    icons: [{ src: "/dheenex-technology-icon.png", sizes: "675x675", type: "image/png" }],
  };
}
