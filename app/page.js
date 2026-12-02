import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import WhatWeDo from "@/components/WhatWeDo";
import WhoWeServe from "@/components/WhoWeServe";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Courses from "@/components/Courses";
import { DESCRIPTION, homeJsonLd, jsonLdHtml, pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "DHEENEX TECHNOLOGIES | Web Development, Mobile App & Digital Solutions in Perambalur, Tamil Nadu",
    description: DESCRIPTION,
    path: "/",
  }),
  title: { absolute: "DHEENEX TECHNOLOGIES | Web Development, Mobile App & Digital Solutions in Perambalur, Tamil Nadu" },
};

export default function Home() {
  return (
    <main className="site-main min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Business, website and course details for Google (schema.org) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeJsonLd())} />
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <WhatWeDo />
      <Process />
      <Projects />
      <Services />
      <Courses />
      <WhoWeServe />
      <CallToAction />
      <Footer />
    </main>
  );
}
