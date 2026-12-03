import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, MessageCircle, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteButton from "@/components/services/QuoteButton";
import ServiceArt from "@/components/services/ServiceArt";
import { SERVICES } from "@/data/services";
import { jsonLdHtml, serviceJsonLd } from "@/lib/seo";

/** Service names as the enquiry form knows them (anything else is sent as "Other: <name>"). */
const ENQUIRY_SERVICE = { "web-development": "Website Development", "app-development": "App Development" };

const btnPrimary =
  "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-yellow-400 text-blue-950 font-bold hover:bg-yellow-300 transition-colors";
const btnGhost =
  "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors";

function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="max-w-3xl mb-8 md:mb-12">
      <p className="text-blue-600 font-semibold uppercase tracking-wide text-xs sm:text-sm mb-2">{eyebrow}</p>
      <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
      {text && <p className="mt-3 text-base md:text-lg text-gray-600">{text}</p>}
    </div>
  );
}

/** One service page: hero, overview, what we offer, technologies, benefits, process, projects, FAQs and a quote CTA. */
export default function ServicePage({ service }) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);
  const enquiryService = ENQUIRY_SERVICE[service.slug] ?? service.name;

  return (
    <main className="site-main min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(serviceJsonLd(service))} />
      <Navbar />

      {/* HERO */}
      <section className="relative pt-[calc(var(--announce-h)+var(--nav-h)+1.5rem)] pb-12 md:pb-20 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.07]" aria-hidden="true" />
        <div className={`absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br ${service.accent} opacity-30 blur-3xl`} aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-200">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                <li><Link href="/services" className="hover:text-white">Services</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                <li aria-current="page" className="text-white font-medium">{service.name}</li>
              </ol>
            </nav>
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${service.accent} text-white text-xs font-bold uppercase tracking-wider mb-4`}>
              <service.icon className="w-4 h-4" aria-hidden="true" /> DHEENEX TECHNOLOGY
            </span>
            <h1 className="text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight">{service.h1}</h1>
            <p className="mt-4 text-lg md:text-xl text-blue-100 max-w-xl">{service.tagline}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <QuoteButton service={enquiryService} className={btnPrimary} />
              <a href="tel:+919361430865" className={btnGhost}><Phone className="w-5 h-5" aria-hidden="true" /> +91 93614 30865</a>
            </div>
          </div>
          <div className="max-w-md mx-auto w-full lg:max-w-none">
            <ServiceArt slug={service.slug} />
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-16">
          <div>
            <SectionHead eyebrow="Overview" title={`${service.name} at DHEENEX TECHNOLOGY`} />
            <div className="space-y-4 text-base md:text-lg leading-relaxed text-gray-700">
              {service.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <aside className="rounded-2xl border border-gray-100 bg-gray-50 p-6 h-fit">
            <h3 className="font-bold text-lg mb-4">Why businesses choose us</h3>
            <ul className="space-y-3">
              {service.benefits.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <span className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center"><Check className="w-4 h-4" aria-hidden="true" /></span>
                  <span className="text-gray-700"><strong className="text-gray-900">{b.title}.</strong> {b.text}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="What we offer" title={`Our ${service.name.toLowerCase()} services`} text={service.summary} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {service.offerings.map((o) => (
              <article key={o.title} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} text-white flex items-center justify-center mb-4`}>
                  <o.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold mb-2">{o.title}</h3>
                <p className="text-gray-600 leading-relaxed">{o.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Technologies" title="Technologies and tools we use" text="Proven, modern tools chosen for speed, security and easy long-term maintenance." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {service.technologies.map((t) => (
              <div key={t.group} className="rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold mb-3">{t.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {t.items.map((i) => <li key={i} className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-900 text-sm font-medium">{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-12 md:py-20 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-yellow-400 font-semibold uppercase tracking-wide text-xs sm:text-sm mb-2">Business benefits</p>
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 max-w-3xl">What {service.name.toLowerCase()} does for your business</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {service.benefits.map((b, i) => (
              <div key={b.title} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <span className="text-3xl font-extrabold text-yellow-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold">{b.title}</h3>
                <p className="mt-2 text-blue-100">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="How we work" title={`Our ${service.name.toLowerCase()} process`} text="A clear, step-by-step process so you always know what happens next." />
          <ol className="grid md:grid-cols-5 gap-4">
            {service.process.map((p, i) => (
              <li key={p.title} className="relative rounded-2xl border border-gray-100 bg-gray-50 p-5">
                <span className={`inline-flex w-9 h-9 rounded-full bg-gradient-to-br ${service.accent} text-white font-bold items-center justify-center`}>{i + 1}</span>
                <h3 className="mt-3 font-bold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Our work" title="Relevant project examples" />
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {service.projects.map((p) => (
              <article key={p.title} className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">{p.type}</span>
                <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-gray-600 flex-1">{p.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => <li key={t} className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-medium">{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <Link href="/#projects" className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900">
            See more of our projects <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="FAQ" title={`${service.name}: frequently asked questions`} />
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {service.faqs.map((f, i) => (
              <details key={f.q} className="group py-1" open={i === 0}>
                <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base md:text-lg font-semibold">{f.q}</h3>
                  <ChevronDown className="w-5 h-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-5 text-gray-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-12 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-blue-900 to-blue-700 text-white p-8 md:p-14 text-center">
            <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold">Let&apos;s talk about your {service.name.toLowerCase()} project</h2>
            <p className="mt-3 text-blue-100 text-lg max-w-2xl mx-auto">Tell us what you need and we&apos;ll get back to you with ideas, a timeline and a free, fixed quote.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <QuoteButton service={enquiryService} className={btnPrimary} />
              <a href="https://wa.me/919361430865" target="_blank" rel="noopener noreferrer" className={btnGhost}>
                <MessageCircle className="w-5 h-5" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES (internal links) */}
      <section className="pb-14 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Explore our other services</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {others.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="group rounded-2xl border border-gray-100 p-5 hover:border-blue-200 hover:shadow-md transition">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.accent} text-white flex items-center justify-center mb-3`}>
                  <s.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold flex items-center gap-1.5">{s.name}<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></h3>
                <p className="mt-1 text-sm text-gray-600">{s.summary}</p>
              </Link>
            ))}
          </div>
          <Link href="/services" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900">
            All services <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
