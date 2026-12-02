import { pageMetadata } from "@/lib/seo";

/** Search title, description and canonical link for this page (the page itself is a client component). */
export const metadata = pageMetadata({
  title: "Contact Support | DheeneX One",
  description: "Get help with your DheeneX One workspace from the DHEENEX TECHNOLOGIES support team: technical issues, billing and onboarding.",
  path: "/dheenex-one/support",
});

export default function Layout({ children }) {
  return children;
}
