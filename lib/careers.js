import { API_URL } from "@/lib/apiUrl";

/**
 * Job posts for the careers pages. They come from DheeneX One (Admin → Careers): only posts set to "Open" and
 * not past their closing date are returned. Pages refresh the list every minute.
 */
const REVALIDATE = 60;

/** Open job posts, newest first. An empty list when the API can't be reached, so the page still builds. */
export async function fetchJobs() {
  if (!API_URL) return [];
  try {
    const res = await fetch(`${API_URL}/public/careers/jobs`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/** One open job post, or null when it is closed, removed or the API can't be reached. */
export async function fetchJob(id) {
  if (!API_URL || !/^[\w-]{1,64}$/.test(id || "")) return null;
  try {
    const res = await fetch(`${API_URL}/public/careers/jobs/${id}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/** "5 Dec 2026" in Indian English. */
export function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

/** Google's JobPosting employment types. */
const EMPLOYMENT = { "Full-time": "FULL_TIME", "Part-time": "PART_TIME", Internship: "INTERN", Contract: "CONTRACTOR", Freelance: "CONTRACTOR" };
export const googleEmploymentType = (t) => EMPLOYMENT[t] || "OTHER";
