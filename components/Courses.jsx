"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Layers, Coffee, Code2, Atom, Smartphone, Palette, Server, Leaf, Binary, Globe, Database, Cpu, Check, Clock, ArrowRight,
} from "lucide-react";
import Swipe from "@/components/Swipe";
import CourseEnrollModal from "@/components/CourseEnrollModal";
import { API_URL } from "@/lib/apiUrl";
import { COURSES as FALLBACK } from "@/data/courses";

/** Icon names come from the admin (server/src/course-plans/course-plans.ts → COURSE_ICONS). */
const ICONS = {
  layers: Layers, coffee: Coffee, code: Code2, atom: Atom, smartphone: Smartphone, palette: Palette,
  server: Server, leaf: Leaf, binary: Binary, globe: Globe, database: Database, cpu: Cpu,
};

export default function Courses() {
  const [enrolling, setEnrolling] = useState(null);
  const [courses, setCourses] = useState(FALLBACK);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`${API_URL}/public/course-plans`, { headers: { Accept: "application/json" }, signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((rows) => Array.isArray(rows) && setCourses(rows))
      .catch(() => {}); // keep the built-in list
    return () => ctrl.abort();
  }, []);

  const closeEnroll = useCallback(() => setEnrolling(null), []);
  const categories = useMemo(() => ["All", ...new Set(courses.map((c) => c.category).filter(Boolean))], [courses]);
  const shown = category === "All" ? courses : courses.filter((c) => c.category === category);
  const popularIndex = Math.max(0, shown.findIndex((c) => c.popular));

  if (!courses.length) return null;

  return (
    <section id="courses" className="py-12 lg:py-20 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-blue-600 dark:text-blue-400 font-semibold tracking-wide uppercase text-sm mb-2">
            Courses
          </h2>
          <h3 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Learn Job-Ready Skills
          </h3>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            AI, full stack, programming, app development and data courses with real projects, mentor support and a certificate on completion.
          </p>
        </div>

        {categories.length > 2 && (
          <div className="-mx-4 px-4 mb-6 md:mb-10 flex gap-2 overflow-x-auto no-scrollbar md:justify-center md:flex-wrap" role="tablist" aria-label="Course categories">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  category === c
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-neutral-800 dark:text-gray-300 dark:hover:bg-neutral-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Phones: swipe one card at a time (opens on the popular plan). Tablets and up: the grid. */}
        <Swipe
          key={category}
          pages={shown.length}
          start={popularIndex}
          label="Courses"
          className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 pt-4 pb-2 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible"
        >
          {shown.map((course) => {
            const Icon = ICONS[course.icon] || Code2;
            return (
              <div
                key={course.id}
                className={`relative snap-start shrink-0 w-[85%] md:w-auto flex flex-col p-6 md:p-8 rounded-2xl border transition-all md:hover:-translate-y-1 hover:shadow-xl ${
                  course.popular
                    ? "border-blue-600 ring-1 ring-blue-600 bg-blue-50/40 dark:bg-blue-900/10"
                    : "border-gray-100 dark:border-white/10 bg-white dark:bg-neutral-900"
                }`}
              >
                <div className="absolute -top-3 left-6 flex gap-2">
                  {course.popular && (
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-600 text-white">Most popular</span>
                  )}
                </div>

                <div className="flex items-center gap-3 mb-5">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white leading-snug">{course.title}</h4>
                </div>

                <p className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mb-6">
                  <Clock className="w-4 h-4" aria-hidden="true" /> {course.duration}
                </p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {course.topics.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm md:text-base text-gray-700 dark:text-gray-300">
                      <Check className="w-5 h-5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setEnrolling(course)}
                  className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold transition-colors ${
                    course.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                  }`}
                >
                  Enroll Now <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </Swipe>
      </div>

      <CourseEnrollModal course={enrolling} onClose={closeEnroll} />
    </section>
  );
}
