"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Layers, Coffee, Code2, Atom, Smartphone, Palette, Server, Leaf, Binary, Globe, Database, Cpu, Check, Clock, ArrowRight,
} from "lucide-react";
import Swipe from "@/components/Swipe";
import CourseEnrollModal from "@/components/CourseEnrollModal";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/** Icon names come from the admin (server/src/course-plans/course-plans.ts → COURSE_ICONS). */
const ICONS = {
  layers: Layers, coffee: Coffee, code: Code2, atom: Atom, smartphone: Smartphone, palette: Palette,
  server: Server, leaf: Leaf, binary: Binary, globe: Globe, database: Database, cpu: Cpu,
};

/** Shown while loading and if the API can't be reached. The real list is edited in admin → Course Plans. */
const FALLBACK = [
  { id: "mern", title: "Full Stack Development (MERN)", category: "Full Stack", icon: "layers", price: 6999, finalPrice: 6999, duration: "4 months", popular: true, topics: ["MongoDB, Express, React, Node.js", "REST APIs & authentication", "Live projects + deployment", "Certificate & internship"] },
  { id: "java", title: "Java Programming", category: "Programming", icon: "coffee", price: 4000, finalPrice: 4000, duration: "2 months", topics: ["Core Java & OOP", "Collections & exceptions", "JDBC & mini projects", "Course certificate"] },
  { id: "python", title: "Python Programming", category: "Programming", icon: "code", price: 4000, finalPrice: 4000, duration: "2 months", topics: ["Python basics to advanced", "File handling & libraries", "Mini projects", "Course certificate"] },
  { id: "nextjs", title: "Next.js Development", category: "Frontend", icon: "globe", price: 4999, finalPrice: 4999, duration: "2 months", topics: ["React + Next.js App Router", "Server components & API routes", "SEO, auth & deployment", "Course certificate"] },
  { id: "nestjs", title: "NestJS Backend Development", category: "Backend", icon: "server", price: 4999, finalPrice: 4999, duration: "2 months", topics: ["TypeScript & NestJS modules", "REST APIs, Prisma & PostgreSQL", "JWT auth & testing", "Course certificate"] },
  { id: "react-native", title: "React Native App Development", category: "Mobile", icon: "smartphone", price: 5999, finalPrice: 5999, duration: "2.5 months", topics: ["React Native & Expo", "Navigation, state & APIs", "Android & iOS app project", "Course certificate"] },
  { id: "dsa", title: "Data Structures & Algorithms (DSA)", category: "Programming", icon: "binary", price: 3999, finalPrice: 3999, duration: "2 months", topics: ["Arrays, linked lists, trees, graphs", "Sorting, searching & DP", "Interview problem solving", "Course certificate"] },
  { id: "spring-boot", title: "Spring Boot Development", category: "Backend", icon: "leaf", price: 5999, finalPrice: 5999, duration: "3 months", topics: ["Spring Boot & Spring Data JPA", "REST APIs & Spring Security", "MySQL & microservices basics", "Course certificate"] },
  { id: "django", title: "Django Web Development", category: "Backend", icon: "database", price: 4999, finalPrice: 4999, duration: "2 months", topics: ["Django models, views & templates", "Django REST Framework", "Auth & deployment", "Course certificate"] },
  { id: "react", title: "React Frontend Development", category: "Frontend", icon: "atom", price: 3999, finalPrice: 3999, duration: "6 weeks", topics: ["HTML, CSS & JavaScript", "React hooks & routing", "Responsive UI projects", "Course certificate"] },
  { id: "flutter", title: "Flutter App Development", category: "Mobile", icon: "smartphone", price: 4999, finalPrice: 4999, duration: "2 months", topics: ["Dart & Flutter widgets", "Firebase integration", "Android & iOS app project", "Course certificate"] },
  { id: "uiux", title: "UI/UX Design", category: "Design", icon: "palette", price: 2999, finalPrice: 2999, duration: "6 weeks", topics: ["Design principles", "Figma wireframes & prototypes", "Portfolio case study", "Course certificate"] },
];

const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const formatDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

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
            Courses & Plans
          </h2>
          <h3 className="text-[1.75rem] leading-tight sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Learn Job-Ready Skills
          </h3>
          <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Hands-on training with real projects, mentor support and a certificate on completion.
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
            const final = course.finalPrice ?? course.price;
            const discounted = final < course.price;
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
                  {discounted && (
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-600 text-white">
                      {course.discountPercent ? `${course.discountPercent}% off` : "Offer"}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 mb-5">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white leading-snug">{course.title}</h4>
                </div>

                <div className="flex items-baseline flex-wrap gap-x-2 mb-1">
                  <span className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">{formatPrice(final)}</span>
                  {discounted && <span className="text-lg text-gray-400 line-through">{formatPrice(course.price)}</span>}
                </div>
                {discounted && (course.discountLabel || course.discountEndsAt) && (
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    {[course.discountLabel, course.discountEndsAt && `till ${formatDate(course.discountEndsAt)}`].filter(Boolean).join(" · ")}
                  </p>
                )}
                <p className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mt-1 mb-6">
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
