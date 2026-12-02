import { pageMetadata } from "@/lib/seo";

/** Search title, description and canonical link for this page (the page itself is a client component). */
export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for using the DHEENEX TECHNOLOGIES website, services and courses.",
  path: "/terms-and-conditions",
});

export default function Layout({ children }) {
  return children;
}
