# SEO and Google Search Console

How the website is set up for Google, and the steps only the site owner can do.

## What the code already does

| Item | Where |
| --- | --- |
| Page titles, descriptions, keywords, canonical links, Open Graph and X (Twitter) cards | `lib/seo.js` → `pageMetadata`, each page's `metadata` |
| Service pages `/services`, `/web-development`, `/digital-solutions`, `/app-development`, `/it-solutions` | content in `data/services.js`, layout in `components/services/ServicePage.jsx` |
| Share images per service page (1200×630) | `app/<service>/opengraph-image.js` → `lib/og.js` |
| Structured data: Organization, WebSite, Courses (home); Service, FAQPage, BreadcrumbList (service pages); ItemList (services hub) | `lib/seo.js` |
| `/sitemap.xml` (service pages added automatically) | `app/sitemap.js` |
| `/robots.txt` (all public pages allowed, points to the sitemap) | `app/robots.js` |
| Canonical address `https://www.dheenex.com` | `NEXT_PUBLIC_SITE_URL` in `.env.production` |
| Admin app kept out of Google (`noindex, nofollow`) | `admin/src/app/layout.tsx` |

To add a service page: add an entry to `SERVICES` in `data/services.js`, then copy one of the service folders in `app/`
(`page.js`, `opengraph-image.js`, `twitter-image.js`) and change the slug. The sitemap, hub page, footer and
"other services" links pick it up.

## Before going live (Vercel project of the website)

1. In **Vercel → Project → Settings → Domains**, keep `www.dheenex.com` as the primary domain and let `dheenex.com`
   redirect to it (the canonical links and sitemap use `www`).
2. In **Settings → Environment Variables** (Production), make sure these are set or removed so `.env.production` applies:
   - `NEXT_PUBLIC_SITE_URL` = `https://www.dheenex.com`
   - `NEXT_PUBLIC_API_URL` = `https://api.dheenex.com` (the old `http://localhost:5000` breaks the pricing and enquiry forms)
3. Redeploy, then open `https://www.dheenex.com/robots.txt` and `https://www.dheenex.com/sitemap.xml` to check them.

## Google Search Console

1. Go to <https://search.google.com/search-console> and sign in with the company Google account.
2. **Add property → Domain**, type `dheenex.com`. Google shows a `google-site-verification=...` TXT record.
   Add it at the domain's DNS provider (where dheenex.com was bought), wait a few minutes, then click **Verify**.
   - Alternative (URL-prefix property `https://www.dheenex.com/`): choose **HTML tag**, copy only the `content="..."`
     code, set it as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel and redeploy, then click **Verify**.
3. **Sitemaps** → enter `sitemap.xml` → **Submit**. Status should become "Success".
4. **URL inspection** → paste `https://www.dheenex.com/` → **Request indexing**. Repeat for
   `/services`, `/web-development`, `/digital-solutions`, `/app-development` and `/it-solutions`.
5. Check **Pages** (indexing) after a few days for errors, and **Performance** for searches, clicks and positions.

## When Google shows another company for "dheenex" or "dheenex technology"

Google may answer "Showing results for dhinexis technology" because a similar name is better known to it. The site
already gives Google the name everywhere: the home page heading, the `/about` page ("About Dheenex Technology"),
page titles, and the company data (`ALT_NAMES` in `lib/seo.js`: Dheenex Technology, DheeneX Technology, Dheenex,
Dheenex Tech). The rest is done outside the code, and it takes a few weeks:

1. Search Console → **URL inspection** → request indexing for `https://www.dheenex.com/` and `https://www.dheenex.com/about`.
2. Create the **Google Business Profile** with the name exactly "Dheenex Technology" and the website `https://www.dheenex.com`.
   This is the strongest signal for name searches.
3. Use the same name and website link on LinkedIn, Facebook, Instagram, WhatsApp Business, JustDial, IndiaMART and Sulekha.
4. On visiting cards, proposals and emails, print `www.dheenex.com`, so people search and click the right site.

Also helpful for "Dheenex" searches:

- **Google Business Profile** (<https://business.google.com>) with the same name, address, phone and website as the
  footer. This is what shows the company panel and Maps listing.
- Link to `https://www.dheenex.com` from the company's Facebook, Instagram, LinkedIn and WhatsApp Business profiles.
- Test pages with <https://pagespeed.web.dev> (speed, mobile) and <https://search.google.com/test/rich-results> (structured data).

New pages usually appear in Google within a few days to a few weeks after indexing is requested; rankings for
competitive searches such as "web development company" build over months.
