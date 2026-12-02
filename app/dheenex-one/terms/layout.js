import { pageMetadata } from "@/lib/seo";

/** Search title, description and canonical link for this page (the page itself is a client component). */
export const metadata = pageMetadata({
  title: "Terms & Conditions | DheeneX One",
  description: "Terms and conditions for using DheeneX One.",
  path: "/dheenex-one/terms",
});

export default function Layout({ children }) {
  return children;
}
