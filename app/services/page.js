import Link from "next/link";
import { ArrowRight, ChevronRight, MapPin, Phone, ShieldCheck, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceArt from "@/components/services/ServiceArt";
import QuoteButton from "@/components/services/QuoteButton";
import { SERVICES, SERVICES_HUB } from "@/data/services";
import { jsonLdHtml, pageMetadata, servicesHubJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: SERVICES_HUB.seoTitle,
  description: SERVICES_HUB.metaDescription,
  keywords: SERVICES_HUB.keywords,
  path: "/services",
});

const REASONS = [
  { icon: Users, title: "One team for everything", text: "Website, app, marketing and software from the same team, so nothing gets lost between agencies." },
  { icon: ShieldCheck, title: "Fixed, written quotes", text: "A clear scope, timeline and price before work starts. No hidden charges." },
  { icon: MapPin, title: "Local and reachable", text: "Based in Perambalur, Tamil Nadu. Talk to us in English or Tamil by phone, WhatsApp or video call." },
];

export default function ServicesPage() {
  return (
    <main className="site-main min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(servicesHubJsonLd(SERVICES))} />
      <Navbar />

      <section className="relative pt-[calc(var(--announce-h)+var(--nav-h)+1.5rem)] pb-12 md:pb-20 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.07]" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-200">
            <ol className="flex justify-center items-center gap-1.5">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-white font-medium">Services</li>
            </ol>
          </nav>
          <h1 className="text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            IT Solutions, Digital Marketing &amp; Web Development Services
          </h1>
          <p className="mt-5 text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            DHEENEX TECHNOLOGY helps businesses grow online: websites that bring enquiries, apps customers love, marketing that gets you found
            on Google, and software that runs your operations.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <QuoteButton service="Other" label="Get a Free Quote" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-yellow-400 text-blue-950 font-bold hover:bg-yellow-300 transition-colors" />
            <a href="tel:+919361430865" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-white/30 font-semibold hover:bg-white/10 transition-colors">
              <Phone className="w-5 h-5" aria-hidden="true" /> +91 93614 30865
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-3">What we do</h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mb-8 md:mb-12">Four services, one team. Pick a service to see what&apos;s included, the technologies we use, our process, examples and answers to common questions.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="group rounded-3xl border border-gray-100 bg-gray-50 overflow-hidden hover:shadow-xl hover:border-blue-200 transition">
                <div className="bg-blue-950 px-8 pt-8 pb-4">
                  <div className="max-w-xs mx-auto"><ServiceArt slug={s.slug} /></div>
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.accent} text-white flex items-center justify-center`}><s.icon className="w-5 h-5" aria-hidden="true" /></span>
                    <h3 className="text-xl md:text-2xl font-bold">{s.name}</h3>
                  </div>
                  <p className="text-gray-600">{s.tagline}</p>
                  <ul className="mt-4 grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-gray-700">
                    {s.offerings.slice(0, 4).map((o) => <li key={o.title} className="flex gap-2"><span className="text-blue-600" aria-hidden="true">•</span>{o.title}</li>)}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-700 group-hover:text-blue-900">
                    Explore {s.name.toLowerCase()} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12">Why work with DHEENEX TECHNOLOGY</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {REASONS.map((r) => (
              <div key={r.title} className="bg-white rounded-2xl border border-gray-100 p-6">
                <r.icon className="w-8 h-8 text-blue-600 mb-3" aria-hidden="true" />
                <h3 className="text-lg font-bold mb-2">{r.title}</h3>
                <p className="text-gray-600">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-gray-600 max-w-3xl">
            Looking to learn instead? We also run job-ready <Link href="/#courses" className="text-blue-700 font-semibold hover:underline">software courses and internships</Link>,
            and our own all-in-one business platform, <Link href="/dheenex-one" className="text-blue-700 font-semibold hover:underline">DheeneX One</Link>.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
