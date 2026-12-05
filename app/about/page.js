import Link from "next/link";
import { ArrowRight, ChevronRight, Code2, Cpu, GraduationCap, Layers, Mail, Phone, Smartphone, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteButton from "@/components/services/QuoteButton";
import { ALT_NAMES, COMPANY, EMAIL, PHONE, SITE_URL, breadcrumbJsonLd, jsonLdHtml, pageMetadata } from "@/lib/seo";

/**
 * /about: the company page. It carries the company name in the title, heading and text (with the other ways people
 * write it), so Google can match searches for "Dheenex" and "Dheenex Technology" to this website.
 */
export const metadata = pageMetadata({
  title: "About Dheenex Technology (DheeneX): IT Company",
  description:
    "Dheenex Technology (DheeneX) is an IT company in Perambalur, Tamil Nadu: web development, mobile apps, digital marketing, IT solutions and software training.",
  keywords: ["Dheenex Technology", "Dheenex", "DheeneX Technology", "Dheenex Tech", "about Dheenex Technology", "Dheenex Technology Perambalur", "dheenex.com"],
  path: "/about",
});

const WHAT_WE_DO = [
  { icon: Code2, title: "Web Development", text: "Business websites, e-commerce stores and web apps that load fast on every phone.", href: "/web-development" },
  { icon: Smartphone, title: "Mobile App Development", text: "Android and iOS apps built with one codebase, published to the Play Store and App Store.", href: "/app-development" },
  { icon: TrendingUp, title: "Digital Marketing & SEO", text: "Google search, Google Business Profile, social media and ads that bring real enquiries.", href: "/digital-solutions" },
  { icon: Cpu, title: "IT Solutions & Custom Software", text: "CRM, ERP and custom software that runs your daily operations.", href: "/it-solutions" },
  { icon: Layers, title: "DheeneX One", text: "Our own all-in-one business platform: CRM, HRMS, ERP, LMS, College ERP and website builder.", href: "/dheenex-one" },
  { icon: GraduationCap, title: "Software Training & Internships", text: "Job-ready courses in Full Stack, Java, Python, AI and Data, with live projects and certificates.", href: "/#courses" },
];

const FACTS = [
  ["Company name", COMPANY],
  ["Also written as", "Dheenex, DheeneX, DheeneX Technology, Dheenex Tech"],
  ["Website", "www.dheenex.com"],
  ["Based in", "Perambalur, Tamil Nadu, India"],
  ["Serves", "Businesses, colleges and students across India"],
  ["Services", "Web development, mobile apps, digital marketing & SEO, IT solutions, software training"],
];

function aboutJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#page`,
        url: `${SITE_URL}/about`,
        name: "About Dheenex Technology",
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: COMPANY, alternateName: ALT_NAMES, url: SITE_URL, email: EMAIL, telephone: PHONE },
        inLanguage: "en-IN",
      },
      breadcrumbJsonLd([["Home", "/"], ["About", "/about"]]),
    ],
  };
}

export default function AboutPage() {
  return (
    <main className="site-main min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(aboutJsonLd())} />
      <Navbar />

      <section className="relative pt-[calc(var(--announce-h)+var(--nav-h)+1.5rem)] pb-12 md:pb-20 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.07]" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-200">
            <ol className="flex justify-center items-center gap-1.5">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-white font-medium">About</li>
            </ol>
          </nav>
          <h1 className="text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-6xl font-extrabold tracking-tight">About Dheenex Technology</h1>
          <p className="mt-5 text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Dheenex Technology (DheeneX) is an IT company that builds websites, mobile apps and business software, helps businesses
            get found on Google, and trains students for software jobs.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3 space-y-4 text-base md:text-lg text-gray-700 leading-relaxed">
            <h2 className="text-[1.75rem] leading-tight sm:text-3xl font-bold text-gray-900">Who we are</h2>
            <p>
              <strong>Dheenex Technology</strong>, also written <strong>DheeneX</strong> or <strong>Dheenex Tech</strong>, is a technology
              company from Perambalur, Tamil Nadu. Our official website is <strong>www.dheenex.com</strong>.
            </p>
            <p>
              We work with shops, clinics, schools, colleges, manufacturers and growing companies across India. One team handles the
              website, the mobile app, the marketing and the software, so our clients have one place to go for everything digital.
            </p>
            <p>
              We also build <Link href="/dheenex-one" className="text-blue-700 font-semibold hover:underline">DheeneX One</Link>, our own
              all-in-one business platform, and run hands-on <Link href="/#courses" className="text-blue-700 font-semibold hover:underline">software
              courses and internships</Link> taught by the same developers who build our client projects.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
              <h2 className="text-lg font-bold mb-4">Company at a glance</h2>
              <dl className="space-y-3 text-sm">
                {FACTS.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-gray-500 font-medium">{k}</dt>
                    <dd className="text-gray-900 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-3">What Dheenex Technology does</h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mb-8 md:mb-12">Services for businesses, a platform to run them, and training for the people who build them.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_WE_DO.map((w) => (
              <Link key={w.title} href={w.href} className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-blue-200 transition">
                <w.icon className="w-8 h-8 text-blue-600 mb-3" aria-hidden="true" />
                <h3 className="text-lg font-bold mb-2">{w.title}</h3>
                <p className="text-gray-600">{w.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 group-hover:text-blue-900">
                  Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-4">Talk to Dheenex Technology</h2>
          <p className="text-gray-600 text-base md:text-lg mb-8">Tell us what you need. We reply with a clear plan and a written quote.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <QuoteButton service="Other" label="Get a Free Quote" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-blue-900 text-white font-bold hover:bg-blue-800 transition-colors" />
            <a href="tel:+919361430865" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition-colors">
              <Phone className="w-5 h-5" aria-hidden="true" /> +91 93614 30865
            </a>
            <a href="mailto:contact@dheenex.com" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-gray-200 font-semibold hover:bg-gray-50 transition-colors">
              <Mail className="w-5 h-5" aria-hidden="true" /> contact@dheenex.com
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
