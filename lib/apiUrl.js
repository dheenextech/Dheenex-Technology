/**
 * Address of the DheeneX One API, used by the pricing, sign-up, courses, enroll and contact forms.
 * Set NEXT_PUBLIC_API_URL on the hosting (Vercel → Project → Settings → Environment Variables) to change it.
 * Without it, a production build uses the live API and `next dev` uses the API on this computer:
 * a production site must never call localhost, which only exists on the visitor's own machine.
 */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "https://dheenex-server.vercel.app" : "http://localhost:5000")
).replace(/\/+$/, "");
