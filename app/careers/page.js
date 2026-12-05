import Link from "next/link";
import { ArrowRight, ChevronRight, Code2, GraduationCap, Rocket, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ApplyForm from "@/components/careers/ApplyForm";
import JobTags from "@/components/careers/JobTags";
import { COMPANY, SITE_URL, breadcrumbJsonLd, jsonLdHtml, pageMetadata } from "@/lib/seo";
import { fetchJobs, formatDate } from "@/lib/careers";

/**
 * /careers: open job posts from DheeneX One (Admin → Careers → Job posts) and a general application form.
 * The list refreshes every minute, so a post set to "Open" in the admin shows here without a new deploy.
 */
export const revalidate = 60;

export const metadata = pageMetadata({
  title: "Careers at Dheenex Technology: Jobs & Internships",
  description:
    "Join Dheenex Technology (DheeneX). See open jobs and internships in web development, app development, AI and digital marketing, and apply online.",
  keywords: ["Dheenex Technology careers", "Dheenex jobs", "DheeneX careers", "IT jobs Perambalur", "software internship Tamil Nadu", "fresher jobs web developer"],
  path: "/careers",
});

const WHY = [
  { icon: Code2, title: "Real projects", text: "Work on live websites, apps and our own platform, DheeneX One, from your first week." },
  { icon: GraduationCap, title: "Learn every day", text: "Senior developers review your work and help you grow your skills." },
  { icon: Rocket, title: "Grow fast", text: "Take ownership early. Good work leads to bigger roles and responsibilities." },
  { icon: Users, title: "Friendly team", text: "A small, supportive team where every voice is heard." },
];

function careersJsonLd(jobs) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/careers#page`,
        url: `${SITE_URL}/careers`,
        name: `Careers at ${COMPANY}`,
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
        ...(jobs.length
          ? {
              mainEntity: {
                "@type": "ItemList",
                itemListElement: jobs.map((j, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/careers/${j.id}`, name: j.title })),
              },
            }
          : {}),
      },
      breadcrumbJsonLd([["Home", "/"], ["Careers", "/careers"]]),
    ],
  };
}

export default async function CareersPage() {
  const jobs = await fetchJobs();

  return (
    <main className="site-main min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(careersJsonLd(jobs))} />
      <Navbar />

      <section className="relative pt-[calc(var(--announce-h)+var(--nav-h)+1.5rem)] pb-12 md:pb-20 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.07]" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-200">
            <ol className="flex justify-center items-center gap-1.5">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-white font-medium">Careers</li>
            </ol>
          </nav>
          <h1 className="text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-6xl font-extrabold tracking-tight">Careers at Dheenex Technology</h1>
          <p className="mt-5 text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Build websites, apps and software that real businesses use every day. See our open roles below and apply online.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#openings" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-white text-blue-950 font-bold hover:bg-blue-50 transition-colors">
              View open roles <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <a href="#apply" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-white/30 font-semibold hover:bg-white/10 transition-colors">
              Send your resume
            </a>
          </div>
        </div>
      </section>

      <section id="openings" className="py-12 md:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-3">Open roles</h2>
          <p className="text-base md:text-lg text-gray-600 mb-8">
            {jobs.length
              ? `${jobs.length} ${jobs.length === 1 ? "opening" : "openings"} right now. Tap a role to see the details and apply.`
              : "We have no open roles right now. Send your resume below and we will contact you when a suitable role opens."}
          </p>

          {jobs.length > 0 && (
            <ul className="space-y-4">
              {jobs.map((job) => (
                <li key={job.id}>
                  <Link
                    href={`/careers/${job.id}`}
                    className="group block rounded-2xl border border-gray-100 bg-white p-5 md:p-6 hover:shadow-lg hover:border-blue-200 transition"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="min-w-0 flex-1">
                        {job.department && <p className="text-sm font-semibold text-blue-700 mb-1">{job.department}</p>}
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-800">{job.title}</h3>
                        {job.summary && <p className="mt-2 text-gray-600 line-clamp-2">{job.summary}</p>}
                        <JobTags job={job} className="mt-4" />
                      </div>
                      <div className="md:text-right shrink-0">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700 group-hover:text-blue-900">
                          View & apply <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                        {job.closingDate && <p className="mt-1 text-sm text-gray-500">Apply by {formatDate(job.closingDate)}</p>}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center">Why work with us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY.map((w) => (
              <div key={w.title} className="bg-white rounded-2xl border border-gray-100 p-6">
                <w.icon className="w-8 h-8 text-blue-600 mb-3" aria-hidden="true" />
                <h3 className="text-lg font-bold mb-2">{w.title}</h3>
                <p className="text-gray-600">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="py-12 md:py-20 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-3 text-center">Send your resume</h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 text-center">
            Don&apos;t see the right role? Tell us about yourself and we will keep your profile for future openings.
          </p>
          <div className="rounded-3xl border border-gray-100 bg-white p-5 sm:p-8 shadow-sm">
            <ApplyForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
