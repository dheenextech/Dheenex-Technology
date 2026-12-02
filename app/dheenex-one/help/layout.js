import { pageMetadata } from "@/lib/seo";

/** Search title, description and canonical link for this page (the page itself is a client component). */
export const metadata = pageMetadata({
  title: "Help Center | DheeneX One",
  description: "Guides and answers for DheeneX One: people, attendance, payroll, projects, courses and more.",
  path: "/dheenex-one/help",
});

export default function Layout({ children }) {
  return children;
}
