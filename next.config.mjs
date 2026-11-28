/** Browser security headers for the public website (no framing by other sites, no MIME sniffing, HTTPS only). */
const SECURITY_HEADERS = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), usb=(), interest-cohort=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  // The DheeneX One docs page was removed; old links go to the Help center
  async redirects() {
    return [{ source: "/dheenex-one/docs", destination: "/dheenex-one/help", permanent: true }];
  },
  // `swcMinify` and `experimental.appDir` were removed: both are always on in this Next.js version
};

export default nextConfig;
