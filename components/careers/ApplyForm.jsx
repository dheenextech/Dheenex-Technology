"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, FileText, GraduationCap, Link2, Loader2, Mail, MapPin, Phone, Send, Upload, User, Briefcase, Globe } from "lucide-react";
import { API_URL } from "@/lib/apiUrl";

const inputCls =
  "w-full pl-11 pr-4 py-3.5 text-base bg-gray-50 border border-gray-200 rounded-2xl outline-none text-gray-900 placeholder:text-gray-400 transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const RESUME_MAX_BYTES = 5 * 1024 * 1024;
const RESUME_TYPES = ".pdf,.doc,.docx";

const EMPTY = {
  name: "",
  email: "",
  mobile: "",
  qualification: "",
  experience: "",
  currentLocation: "",
  linkedinUrl: "",
  portfolioUrl: "",
  coverLetter: "",
};

/** Label + input with an icon on the left. */
function Input({ id, label, icon: Icon, required, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" aria-hidden="true" />
        <input id={id} name={id} required={required} className={inputCls} {...props} />
      </div>
    </div>
  );
}

/**
 * Job application form. Sends the details and the resume to DheeneX One; the application then shows in
 * Admin → Careers → Applications. Without `jobId` it is a general application (no specific opening).
 */
export default function ApplyForm({ jobId = "", jobTitle = "" }) {
  const [form, setForm] = useState(EMPTY);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null); // what was sent, shown on the success screen
  const fileRef = useRef(null);
  const doneRef = useRef(null);

  // The form is long: bring the success screen into view
  useEffect(() => {
    if (done) doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [done]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const pickResume = (e) => {
    const file = e.target.files?.[0] || null;
    setError("");
    if (file && !/\.(pdf|docx?)$/i.test(file.name)) {
      setError("Please upload your resume as a PDF or Word file.");
      e.target.value = "";
      return setResume(null);
    }
    if (file && file.size > RESUME_MAX_BYTES) {
      setError("The resume file is larger than 5 MB. Please upload a smaller file.");
      e.target.value = "";
      return setResume(null);
    }
    setResume(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!API_URL) return setError("Applications are not open right now. Please email contact@dheenex.com.");
    setLoading(true);
    setError("");
    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => v.trim() && body.append(k, v.trim()));
    if (jobId) body.append("jobId", jobId);
    if (resume) body.append("resume", resume);
    try {
      const res = await fetch(`${API_URL}/public/careers/apply`, { method: "POST", body });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        setDone({
          jobTitle: data?.jobTitle || jobTitle || "General application",
          name: form.name.trim(),
          email: form.email.trim(),
          mobile: form.mobile.trim(),
          resume: resume?.name || "",
          at: new Date().toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }),
        });
        setForm(EMPTY);
        setResume(null);
      } else if (res.status === 429) {
        setError("Too many tries. Please wait a minute and send again.");
      } else {
        const data = await res.json().catch(() => null);
        setError((Array.isArray(data?.message) ? data.message[0] : data?.message) || "Could not send. Please try again.");
      }
    } catch {
      setError("No internet connection. Please try again.");
    }
    setLoading(false);
  };

  if (done) {
    const rows = [
      ["Applied for", done.jobTitle],
      ["Name", done.name],
      ["Email", done.email],
      ["Mobile", done.mobile],
      ["Resume", done.resume || "Not attached"],
      ["Sent on", done.at],
    ];
    return (
      <div ref={doneRef} className="py-4 sm:py-6" role="status">
        <div className="text-center">
          <span className="inline-flex w-20 h-20 items-center justify-center rounded-full bg-green-50 mb-4">
            <CheckCircle2 className="w-12 h-12 text-green-500" aria-hidden="true" />
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Application submitted successfully</h3>
          <p className="mt-2 text-gray-600 max-w-md mx-auto">
            Thank you, {done.name.split(" ")[0]}. We have received your application and sent it to our hiring team.
          </p>
        </div>

        <dl className="mt-8 rounded-2xl border border-gray-100 bg-gray-50 divide-y divide-gray-100 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-4 px-5 py-3">
              <dt className="sm:w-32 shrink-0 text-gray-500 font-medium">{k}</dt>
              <dd className="text-gray-900 font-semibold break-all">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <h4 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
            <CalendarCheck className="w-5 h-5 text-blue-600" aria-hidden="true" /> What happens next
          </h4>
          <ol className="space-y-3">
            {[
              "Our hiring team reviews your profile and resume.",
              "If your profile matches, we call or email you to schedule an interview.",
              "After the interview, we share the result with you by phone or email.",
            ].map((step, i) => (
              <li key={step} className="flex gap-3 text-gray-700">
                <span className="w-7 h-7 shrink-0 rounded-full bg-blue-600 text-white text-sm font-bold inline-flex items-center justify-center">{i + 1}</span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-gray-500">Please keep your phone reachable and check your email, including the spam folder.</p>
        </div>

        <div className="mt-8 rounded-2xl bg-blue-50 border border-blue-100 px-5 py-4 text-sm text-blue-950">
          <p className="font-semibold mb-2">Questions about your application?</p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
            <a href="mailto:contact@dheenex.com" className="inline-flex items-center gap-2 font-semibold hover:underline">
              <Mail className="w-4 h-4" aria-hidden="true" /> contact@dheenex.com
            </a>
            <a href="tel:+919361430865" className="inline-flex items-center gap-2 font-semibold hover:underline">
              <Phone className="w-4 h-4" aria-hidden="true" /> +91 93614 30865
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/careers#openings" className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors">
            See other open roles <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <button type="button" onClick={() => setDone(null)} className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Send another application
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Input id="name" label="Full name" icon={User} required autoComplete="name" maxLength={120} value={form.name} onChange={set("name")} placeholder="Your full name" />
        <Input id="email" label="Email" icon={Mail} required type="email" autoComplete="email" maxLength={160} value={form.email} onChange={set("email")} placeholder="you@example.com" />
        <Input id="mobile" label="Mobile number" icon={Phone} required type="tel" autoComplete="tel" maxLength={20} value={form.mobile} onChange={set("mobile")} placeholder="+91 98765 43210" />
        <Input id="qualification" label="Qualification" icon={GraduationCap} maxLength={160} value={form.qualification} onChange={set("qualification")} placeholder="e.g. B.E. Computer Science, 2025" />
        <Input id="experience" label="Experience" icon={Briefcase} maxLength={80} value={form.experience} onChange={set("experience")} placeholder="e.g. Fresher or 2 years" />
        <Input id="currentLocation" label="Current location" icon={MapPin} maxLength={120} value={form.currentLocation} onChange={set("currentLocation")} placeholder="City" />
        <Input id="linkedinUrl" label="LinkedIn profile" icon={Link2} maxLength={300} value={form.linkedinUrl} onChange={set("linkedinUrl")} placeholder="linkedin.com/in/your-name" />
        <Input id="portfolioUrl" label="Portfolio / GitHub" icon={Globe} maxLength={300} value={form.portfolioUrl} onChange={set("portfolioUrl")} placeholder="github.com/your-name" />
      </div>

      <div>
        <span className="block text-sm font-semibold text-gray-700 mb-1.5">Resume (PDF or Word, up to 5 MB)</span>
        <label
          htmlFor="resume"
          className="flex items-center gap-3 w-full px-4 py-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/40 transition"
        >
          {resume ? <FileText className="w-6 h-6 text-blue-600 shrink-0" aria-hidden="true" /> : <Upload className="w-6 h-6 text-gray-400 shrink-0" aria-hidden="true" />}
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-gray-900 truncate">{resume ? resume.name : "Choose your resume file"}</span>
            <span className="block text-sm text-gray-500">{resume ? `${(resume.size / 1024 / 1024).toFixed(2)} MB` : "Tap to upload"}</span>
          </span>
          {resume && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setResume(null);
                if (fileRef.current) fileRef.current.value = "";
              }}
              className="text-sm font-semibold text-red-600 hover:underline"
            >
              Remove
            </button>
          )}
        </label>
        <input ref={fileRef} id="resume" name="resume" type="file" accept={RESUME_TYPES} onChange={pickResume} className="sr-only" />
      </div>

      <div>
        <label htmlFor="coverLetter" className="block text-sm font-semibold text-gray-700 mb-1.5">
          Why do you want to join us?
        </label>
        <textarea
          id="coverLetter"
          name="coverLetter"
          rows={4}
          maxLength={4000}
          value={form.coverLetter}
          onChange={set("coverLetter")}
          placeholder="A few lines about you, your skills and the projects you have built."
          className="w-full px-4 py-3.5 text-base bg-gray-50 border border-gray-200 rounded-2xl outline-none text-gray-900 placeholder:text-gray-400 transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 resize-y"
        />
      </div>

      {error && (
        <p className="text-sm font-medium text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full h-14 inline-flex items-center justify-center gap-2 text-white text-base font-bold bg-blue-600 hover:bg-blue-700 rounded-2xl transition shadow-lg shadow-blue-600/25 active:scale-[0.99] disabled:opacity-70"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> : <Send className="w-5 h-5" aria-hidden="true" />}
        {loading ? "Sending…" : jobTitle ? `Apply for ${jobTitle}` : "Send application"}
      </button>
      <p className="text-xs text-gray-500 text-center">We use your details only to review your application.</p>
    </form>
  );
}
