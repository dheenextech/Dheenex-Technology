"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useDragControls } from "framer-motion";
import { X, CheckCircle2, User, Mail, Phone, School, MapPin, GraduationCap, Loader2, ArrowRight, Clock, ShieldCheck } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const MODES = [
  { value: "Offline", label: "Classroom" },
  { value: "Online", label: "Online" },
  { value: "Hybrid", label: "Hybrid" },
];
const BATCHES = ["Weekday", "Weekend", "Fast Track"];
const TIMINGS = ["Morning", "Afternoon", "Evening"];

const EMPTY = {
  fullName: "", phone: "", email: "", gender: "", qualification: "", institution: "", city: "",
  studyMode: "Offline", batchType: "Weekday", batchTiming: "", message: "", website: "",
};

const inputCls =
  "w-full pl-11 pr-4 py-3 text-base bg-gray-50 border border-gray-200 rounded-2xl outline-none text-gray-900 placeholder:text-gray-400 transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

function Field({ label, icon: Icon, optional, children }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}
        {optional && <span className="text-gray-400 font-normal"> (optional)</span>}
      </span>
      <span className="relative block">
        <Icon className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
        {children}
      </span>
    </label>
  );
}

function Choice({ label, options, value, onChange }) {
  return (
    <div>
      <span className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const text = typeof o === "string" ? o : o.label;
          const on = value === v;
          return (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(on && label.includes("optional") ? "" : v)}
              className={`px-3.5 py-2 rounded-full text-sm font-medium border transition ${
                on ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
              }`}
            >
              {text}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Enroll form for one course plan. Saves the person as an Enquiry in admin → Extra Courses → Students. */
export default function CourseEnrollModal({ course, onClose }) {
  const open = !!course;
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);
  const [error, setError] = useState("");
  const drag = useDragControls();

  // Closing clears the thank-you and any error, so the next course opens on a fresh form
  const close = useCallback(() => {
    setDone(null);
    setError("");
    onClose();
  }, [onClose]);

  // Escape closes; the page behind doesn't scroll
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close]);

  const set = (k, v) => {
    setError("");
    setForm((f) => ({ ...f, [k]: v }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/[\s()-]/g, ""))) return setError("Please enter a valid 10-digit mobile number.");
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/public/course-enrollments`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, planId: course.id }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setDone({ name: form.fullName.trim().split(/\s+/)[0], enrollmentNo: data?.enrollmentNo });
        setForm((f) => ({ ...EMPTY, studyMode: f.studyMode, batchType: f.batchType }));
      } else if (res.status === 429) {
        setError("Too many tries. Please wait a minute and try again.");
      } else {
        setError((Array.isArray(data?.message) ? data.message[0] : data?.message) || "Could not send. Please try again.");
      }
    } catch {
      setError("No internet connection. Please try again.");
    }
    setLoading(false);
  };

  const final = course ? course.finalPrice ?? course.price : 0;
  const discounted = course && final < course.price;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center sm:p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enroll-title"
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            drag="y"
            dragListener={false}
            dragControls={drag}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => (info.offset.y > 120 || info.velocity.y > 600) && close()}
            className="relative w-full max-w-lg bg-white rounded-t-[28px] sm:rounded-3xl shadow-2xl flex flex-col max-h-[94dvh] sm:max-h-[90dvh] overflow-hidden"
          >
            {/* Header: the chosen course and its price */}
            <div onPointerDown={(e) => drag.start(e)} className="relative shrink-0 bg-gradient-to-br from-blue-50 via-white to-emerald-50 px-5 sm:px-7 pt-3 sm:pt-6 pb-5 touch-none">
              <div className="sm:hidden mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-300" aria-hidden="true" />
              <button
                type="button"
                onClick={close}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Close"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/80 shadow-sm text-gray-500 hover:text-gray-800"
              >
                <X className="w-5 h-5" />
              </button>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Enroll in</p>
              <h2 id="enroll-title" className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight pr-10">{course.title}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="font-bold text-gray-900 text-lg">{formatPrice(final)}</span>
                {discounted && <span className="text-gray-400 line-through">{formatPrice(course.price)}</span>}
                {discounted && course.discountLabel && <span className="text-emerald-700 font-medium">{course.discountLabel}</span>}
                <span className="inline-flex items-center gap-1 text-gray-500"><Clock className="w-4 h-4" aria-hidden="true" /> {course.duration}</span>
              </div>
            </div>

            {done ? (
              <div className="flex flex-col items-center justify-center text-center px-6 py-12">
                <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", damping: 12, stiffness: 200 }} className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900">{done.name ? `Thank you, ${done.name}!` : "Thank you!"}</h3>
                <p className="text-gray-600 mt-2 max-w-sm">
                  Your enrollment request for <b>{course.title}</b> is received. Our team will call you soon with batch details.
                </p>
                {done.enrollmentNo && (
                  <p className="mt-4 text-sm text-gray-500">
                    Reference number: <span className="font-mono font-semibold text-gray-900">{done.enrollmentNo}</span>
                  </p>
                )}
                <button type="button" onClick={close} className="mt-6 px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800">Done</button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col min-h-0 flex-1">
                <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7 pt-5 pb-4 space-y-4">
                  <Field label="Full name" icon={User}>
                    <input required minLength={2} maxLength={100} autoComplete="name" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="Enter your full name" className={inputCls} />
                  </Field>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Mobile number" icon={Phone}>
                      <input required type="tel" inputMode="tel" autoComplete="tel" maxLength={16} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="10-digit mobile" className={inputCls} />
                    </Field>
                    <Field label="Email" icon={Mail}>
                      <input required type="email" autoComplete="email" maxLength={200} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className={inputCls} />
                    </Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Qualification" icon={GraduationCap} optional>
                      <input maxLength={120} value={form.qualification} onChange={(e) => set("qualification", e.target.value)} placeholder="e.g. B.E. CSE, 12th" className={inputCls} />
                    </Field>
                    <Field label="College / company" icon={School} optional>
                      <input maxLength={150} value={form.institution} onChange={(e) => set("institution", e.target.value)} placeholder="Where you study or work" className={inputCls} />
                    </Field>
                  </div>
                  <Field label="City" icon={MapPin} optional>
                    <input maxLength={80} autoComplete="address-level2" value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="Your city" className={inputCls} />
                  </Field>

                  <Choice label="Gender (optional)" options={["Male", "Female", "Other"]} value={form.gender} onChange={(v) => set("gender", v)} />
                  <Choice label="How do you want to study?" options={MODES} value={form.studyMode} onChange={(v) => set("studyMode", v)} />
                  <Choice label="Batch" options={BATCHES} value={form.batchType} onChange={(v) => set("batchType", v)} />
                  <Choice label="Preferred timing (optional)" options={TIMINGS} value={form.batchTiming} onChange={(v) => set("batchTiming", v)} />

                  <label className="block">
                    <span className="block text-sm font-medium text-gray-700 mb-1.5">Message <span className="text-gray-400 font-normal">(optional)</span></span>
                    <textarea rows={2} maxLength={500} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Anything we should know, e.g. best time to call" className="w-full px-4 py-3 text-base bg-gray-50 border border-gray-200 rounded-2xl outline-none text-gray-900 placeholder:text-gray-400 transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 resize-none" />
                  </label>

                  {/* Hidden from people; bots that fill every field are ignored */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} className="hidden" aria-hidden="true" />
                </div>

                <div className="shrink-0 border-t border-gray-100 px-5 sm:px-7 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] bg-white">
                  {error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}
                  <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60">
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Send enrollment request <ArrowRight className="w-4 h-4" /></>}
                  </button>
                  <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-gray-500">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> No payment now. We call you to confirm your batch.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
