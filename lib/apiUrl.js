/**
 * Addresses the website uses. All come from env, none is written in the code:
 *   NEXT_PUBLIC_API_URL    DheeneX One API (pricing, sign-up, courses, enroll and contact forms), e.g. https://api.dheenex.com
 *   NEXT_PUBLIC_ADMIN_URL  admin app the "Sign in" buttons open, e.g. https://admin.dheenex.com
 *   NEXT_PUBLIC_SITE_URL   this website (canonical links, sitemap), e.g. https://www.dheenex.com (lib/seo.js)
 * The live values are in .env.production (used by `next build`, so also by Vercel); a variable set in
 * Vercel → Project → Settings → Environment Variables wins over the file. The localhost fallbacks below are only
 * for `next dev` on this computer: a production build without the variable gets "" instead of localhost.
 */
const isProd = process.env.NODE_ENV === "production";
const clean = (value, devFallback) => (value || (isProd ? "" : devFallback)).replace(/\/+$/, "");

export const API_URL = clean(process.env.NEXT_PUBLIC_API_URL, "http://localhost:5000");
export const ADMIN_URL = clean(process.env.NEXT_PUBLIC_ADMIN_URL, "http://localhost:3000");
