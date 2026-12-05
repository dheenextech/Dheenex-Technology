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
export const SOCIAL = ["https://www.facebook.com/profile.php?id=61585332539713", "https://www.linkedin.com/company/dheenex/"];

export const DESCRIPTION =
  "DHEENEX TECHNOLOGY: IT solutions, web development, mobile apps, digital marketing and SEO from Perambalur, Tamil Nadu, for businesses across India.";

/** Other ways people write the company name; Google uses them to match brand searches and pick the site name. */
export const ALT_NAMES = ["Dheenex Technology", "DheeneX Technology", "Dheenex", "Dheenex Tech"];

/** Search phrases: the company name, services, location and courses. */
export const KEYWORDS = [
  "DHEENEX TECHNOLOGY", "Dheenex Technology", "DheeneX Technology", "Dheenex", "Dheenex Tech", "dheenex.com",
  "Dheenex Technology Perambalur", "Dheenex Technology Tamil Nadu", "Dheenex Technology India", "Dheenex Technology company",
  "Dheenex Technology courses", "Dheenex Technology internship", "Dheenex Technology training", "Dheenex IT solutions", "IT solutions company Perambalur", "digital marketing company Perambalur", "web development company in Perambalur", "mobile app development Perambalur",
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
        alternateName: ALT_NAMES,
        legalName: COMPANY,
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
        knowsAbout: ["Web development", "Mobile app development", "Digital marketing", "SEO", "IT solutions", "Custom software development", "UI/UX design"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: [
            ["Web Development", "/web-development"], ["Digital Solutions & Digital Marketing", "/digital-solutions"],
            ["Mobile App Development", "/app-development"], ["IT Solutions & Custom Software", "/it-solutions"],
          ].map(([name, path]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: abs(path), provider: { "@id": org }, areaServed: "India" } })),
        },
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: COMPANY, alternateName: ALT_NAMES, publisher: { "@id": org }, inLanguage: "en-IN" },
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

/**
 * Per-page metadata: own title, description, keywords, canonical link and share card. Pages with their own
 * opengraph-image file pass `image: null`: Next.js then uses that file for Open Graph and X (Twitter).
 */
export function pageMetadata({ title, description, path, keywords, image = "/dheenex-technology-og.jpg" }) {
  const images = image ? [{ url: image, width: 1200, height: 630, alt: COMPANY }] : undefined;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: COMPANY, type: "website", locale: "en_IN", ...(images ? { images } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images: [image] } : {}) },
  };
}

const ORG_ID = () => `${SITE_URL}/#organization`;

/** Breadcrumb trail for Google ("Home › Services › Web Development"). `items`: [name, path][]. */
export function breadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path === "/" ? "" : path) })),
  };
}

/** Structured data for one service page: the service, its FAQs and the breadcrumb. */
export function serviceJsonLd(service) {
  const url = abs(`/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        url,
        image: abs(`/${service.slug}/opengraph-image`),
        provider: {
          "@type": "Organization",
          "@id": ORG_ID(),
          name: COMPANY,
          alternateName: ALT_NAMES,
          url: SITE_URL,
          logo: abs("/dheenex-technology-logo.png"),
          telephone: PHONE,
          email: EMAIL,
          address: { "@type": "PostalAddress", ...ADDRESS },
        },
        areaServed: [{ "@type": "State", name: "Tamil Nadu" }, { "@type": "Country", name: "India" }],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.name,
          itemListElement: service.offerings.map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.title, description: o.text } })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: service.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      breadcrumbJsonLd([["Home", "/"], ["Services", "/services"], [service.name, `/${service.slug}`]]),
    ],
  };
}

/** Structured data for /services: the list of service pages and the breadcrumb. */
export function servicesHubJsonLd(services) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: `Services by ${COMPANY}`,
        itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(`/${s.slug}`) })),
      },
      breadcrumbJsonLd([["Home", "/"], ["Services", "/services"]]),
    ],
  };
}
