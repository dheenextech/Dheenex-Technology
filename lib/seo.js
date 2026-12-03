import { COURSES } from "@/data/courses";

/**
 * Company details used for search engines (page titles, Google business data, sitemap). Keep them the same as the
 * footer. SITE_URL comes from NEXT_PUBLIC_SITE_URL (.env.production); localhost only under `next dev`.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "" : "http://localhost:3000")
).replace(/\/+$/, "");
export const COMPANY = "DHEENEX TECHNOLOGY";
export const PHONE = "+919361430865";
export const EMAIL = "contact@dheenex.com";
export const ADDRESS = {
  streetAddress: "1/291, Anna Nagar, Ogalur, Kunnam Tk",
  addressLocality: "Perambalur",
  addressRegion: "Tamil Nadu",
  postalCode: "621108",
  addressCountry: "IN",
};
export const SOCIAL = ["https://www.facebook.com/profile.php?id=61585332539713"];

export const DESCRIPTION =
  "DHEENEX TECHNOLOGY is a web development, mobile app development and digital solutions company in Perambalur, Tamil Nadu, serving businesses across India. We also teach job-ready AI, full stack, Java, Python, React, React Native, DSA, data science and Gen AI courses.";

/** Search phrases: services, location and courses. */
export const KEYWORDS = [
  "DHEENEX TECHNOLOGY", "Dheenex", "web development company in Perambalur", "mobile app development Perambalur",
  "website design Perambalur", "digital solutions Tamil Nadu", "web development Tamil Nadu", "app development Tamil Nadu",
  "software company Perambalur", "IT company Perambalur", "web development India", "mobile app development India",
  "custom software development", "e-commerce website development", "SaaS product development", "UI/UX design",
  "React Native app development", "Next.js development", "SEO services", "digital marketing solutions",
  "software training institute Perambalur", "IT courses Perambalur", "AI with full stack course", "MERN stack course",
  "Java course", "Python course", "React and Next.js course", "React Native course", "DSA course", "AI ML course",
  "data science course", "agentic AI course", "generative AI course", "internship with certificate",
];

const abs = (path) => `${SITE_URL}${path}`;

/** Structured data for the home page: the business, the website and the courses (schema.org JSON-LD). */
export function homeJsonLd() {
  const org = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": org,
        name: COMPANY,
        alternateName: "Dheenex",
        url: SITE_URL,
        logo: abs("/dheenex-technology-logo.png"),
        image: abs("/dheenex-technology-og.jpg"),
        description: DESCRIPTION,
        email: EMAIL,
        telephone: PHONE,
        address: { "@type": "PostalAddress", ...ADDRESS },
        areaServed: [
          { "@type": "City", name: "Perambalur" },
          { "@type": "State", name: "Tamil Nadu" },
          { "@type": "Country", name: "India" },
        ],
        sameAs: SOCIAL,
        contactPoint: { "@type": "ContactPoint", telephone: PHONE, email: EMAIL, contactType: "customer service", areaServed: "IN", availableLanguage: ["English", "Tamil"] },
        knowsAbout: ["Web development", "Mobile app development", "Digital solutions", "Software development", "UI/UX design", "SEO"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: [
            "Web Development", "Mobile App Development", "Digital Solutions", "Custom Software Development", "E-commerce Websites", "UI/UX Design",
          ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, provider: { "@id": org }, areaServed: "India" } })),
        },
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: COMPANY, publisher: { "@id": org }, inLanguage: "en-IN" },
      {
        "@type": "ItemList",
        name: `Courses at ${COMPANY}`,
        itemListElement: COURSES.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: c.title,
            description: c.topics.join(". "),
            url: abs("/#courses"),
            provider: { "@id": org },
          },
        })),
      },
    ],
  };
}

/** For <script type="application/ld+json">: escapes "<" so the data can't close the tag. */
export const jsonLdHtml = (data) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

/** Per-page metadata: own title, description, canonical link and share card. */
export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: COMPANY, type: "website", locale: "en_IN", images: [{ url: "/dheenex-technology-og.jpg", width: 1200, height: 630, alt: COMPANY }] },
    twitter: { card: "summary_large_image", title, description, images: ["/dheenex-technology-og.jpg"] },
  };
}
