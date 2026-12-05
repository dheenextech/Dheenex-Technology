import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, ChevronRight, IndianRupee, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ApplyForm from "@/components/careers/ApplyForm";
import JobTags from "@/components/careers/JobTags";
import { ADDRESS, COMPANY, SITE_URL, breadcrumbJsonLd, jsonLdHtml, pageMetadata } from "@/lib/seo";
import { fetchJob, formatDate, googleEmploymentType } from "@/lib/careers";

/** /careers/[id]: one open job post with the full details and the application form. */
export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const job = await fetchJob(id);
  if (!job) return { title: "Job not found", robots: { index: false } };
  const where = job.workMode === "Remote" ? "Remote" : job.location;
  return pageMetadata({
    title: `${job.title} Job at Dheenex Technology${where ? ` (${where})` : ""}`,
    description: (job.summary || `${job.employmentType} ${job.title} role at Dheenex Technology. Apply online.`).slice(0, 160),
    path: `/careers/${job.id}`,
  });
}

/** Google for Jobs structured data. Remote roles are marked TELECOMMUTE and open to India. */
function jobJsonLd(job) {
  const remote = job.workMode === "Remote";
  const text = [job.summary, job.description].filter(Boolean).join("\n\n");
  const list = (title, items) => (items?.length ? `<p><strong>${title}</strong></p><ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "JobPosting",
        title: job.title,
        description:
          text
            .split(/\n{2,}/)
            .map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`)
            .join("") +
            list("Responsibilities", job.responsibilities) +
            list("Requirements", job.requirements) || `<p>${esc(job.title)}</p>`,
        datePosted: job.postedAt,
        ...(job.closingDate ? { validThrough: job.closingDate } : {}),
        employmentType: googleEmploymentType(job.employmentType),
        hiringOrganization: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: COMPANY, sameAs: SITE_URL, logo: `${SITE_URL}/icon.png` },
        ...(remote
          ? { jobLocationType: "TELECOMMUTE", applicantLocationRequirements: { "@type": "Country", name: "India" } }
          : {
              jobLocation: {
                "@type": "Place",
                address: { "@type": "PostalAddress", ...ADDRESS, ...(job.location ? { addressLocality: job.location } : {}) },
              },
            }),
        ...(job.openings ? { totalJobOpenings: job.openings } : {}),
        ...(job.skills?.length ? { skills: job.skills.join(", ") } : {}),
        directApply: true,
        url: `${SITE_URL}/careers/${job.id}`,
      },
      breadcrumbJsonLd([["Home", "/"], ["Careers", "/careers"], [job.title, `/careers/${job.id}`]]),
    ],
  };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function Bullets({ title, items }) {
  if (!items?.length) return null;
  return (
    <div>
      <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-gray-700">
            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function JobPage({ params }) {
  const { id } = await params;
  const job = await fetchJob(id);
  if (!job) notFound();

  const facts = [
    [Users, "Openings", job.openings ? String(job.openings) : null],
    [IndianRupee, "Salary", job.salary],
    [CalendarDays, "Posted on", formatDate(job.postedAt)],
    [CalendarDays, "Apply by", job.closingDate ? formatDate(job.closingDate) : null],
  ].filter(([, , v]) => v);

  return (
    <main className="site-main min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jobJsonLd(job))} />
      <Navbar />

      <section className="relative pt-[calc(var(--announce-h)+var(--nav-h)+1.5rem)] pb-12 md:pb-16 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.07]" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-200">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-white font-medium truncate max-w-[14rem] sm:max-w-none">{job.title}</li>
            </ol>
          </nav>
          {job.department && <p className="text-blue-200 font-semibold mb-2">{job.department}</p>}
          <h1 className="text-[2rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold tracking-tight">{job.title}</h1>
          {job.summary && <p className="mt-4 text-lg text-blue-100 max-w-3xl">{job.summary}</p>}
          <JobTags job={job} className="mt-6 [&>li]:bg-white/10 [&>li]:text-white [&_svg]:text-blue-200" />
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {job.description && (
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-4">About the role</h2>
                <div className="space-y-4 text-gray-700 leading-relaxed whitespace-pre-line">{job.description}</div>
              </div>
            )}
            <Bullets title="What you will do" items={job.responsibilities} />
            <Bullets title="What we are looking for" items={job.requirements} />
            {job.skills?.length > 0 && (
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-4">Skills</h2>
                <ul className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <li key={s} className="rounded-full bg-blue-50 text-blue-800 px-3 py-1 text-sm font-semibold">{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            {facts.length > 0 && (
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
                <h2 className="text-lg font-bold mb-4">Job details</h2>
                <dl className="space-y-3 text-sm">
                  {facts.map(([Icon, k, v]) => (
                    <div key={k} className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-blue-600 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-gray-500 font-medium">{k}</dt>
                        <dd className="text-gray-900 font-semibold">{v}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <a href="#apply" className="flex items-center justify-center h-12 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors">
              Apply now
            </a>
            <Link href="/careers" className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-700">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All open roles
            </Link>
          </aside>
        </div>
      </section>

      <section id="apply" className="py-12 md:py-20 bg-gray-50 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold mb-3 text-center">Apply for {job.title}</h2>
          <p className="text-base md:text-lg text-gray-600 mb-8 text-center">Fill in your details and upload your resume. It takes about two minutes.</p>
          <div className="rounded-3xl border border-gray-100 bg-white p-5 sm:p-8 shadow-sm">
            <ApplyForm jobId={job.id} jobTitle={job.title} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
