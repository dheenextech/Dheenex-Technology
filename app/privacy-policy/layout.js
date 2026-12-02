import { pageMetadata } from "@/lib/seo";

/** Search title, description and canonical link for this page (the page itself is a client component). */
export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How DHEENEX TECHNOLOGIES collects, uses and protects your personal information on our website and services.",
  path: "/privacy-policy",
});

export default function Layout({ children }) {
  return children;
}
