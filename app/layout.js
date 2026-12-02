import { Lexend } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import WhatsAppChat from "@/components/WhatsAppChat";
import MotionProvider from "@/components/MotionProvider";
import { COMPANY, DESCRIPTION, KEYWORDS, SITE_URL } from "@/lib/seo";

// Same font as the DheeneX One admin app (variable font: every weight 100-900)
const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"], display: "swap" });

// Light design on every device, also when the phone is in Dark mode (see globals.css)
export const viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

/**
 * Site-wide search settings. Each page adds its own title, description and canonical link (lib/seo.js → pageMetadata);
 * page titles get " | DHEENEX TECHNOLOGIES" added. Favicon: app/icon.png and app/apple-icon.png (/dheenex-one has its own).
 */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DHEENEX TECHNOLOGIES | Web Development, Mobile App & Digital Solutions in Perambalur, Tamil Nadu",
    template: "%s | DHEENEX TECHNOLOGIES",
  },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: COMPANY,
  authors: [{ name: COMPANY, url: SITE_URL }],
  creator: COMPANY,
  publisher: COMPANY,
  category: "technology",
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    title: "DHEENEX TECHNOLOGIES | Web Development, Mobile App & Digital Solutions",
    description: DESCRIPTION,
    siteName: COMPANY,
    images: [{ url: "/dheenex-technology-og.jpg", width: 1200, height: 630, alt: "DHEENEX TECHNOLOGIES: web development, mobile apps and digital solutions" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DHEENEX TECHNOLOGIES | Web Development, Mobile App & Digital Solutions",
    description: DESCRIPTION,
    images: ["/dheenex-technology-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Perambalur, Tamil Nadu, India",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={lexend.variable}>
      <body className="bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300 relative">
        {/* Hide the "New launch" bar before first paint when it was closed in this session (see Navbar) */}
        <Script id="announce-state" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem("dx-announce-off")==="1")document.documentElement.dataset.announce="off"}catch(e){}`}
        </Script>
        <MotionProvider>
          {children}
          <BottomNav />
          <WhatsAppChat />
        </MotionProvider>
      </body>
    </html>
  );
}
