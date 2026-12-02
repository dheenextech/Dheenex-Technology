import { pageMetadata } from "@/lib/seo";

/** Search title, description and canonical link for this page (the page itself is a client component). */
export const metadata = pageMetadata({
  title: "Privacy Policy | DheeneX One",
  description: "How DheeneX One stores, uses and protects your organization's data.",
  path: "/dheenex-one/privacy",
});

export default function Layout({ children }) {
  return children;
}
