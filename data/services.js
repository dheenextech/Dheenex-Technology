import {
  Globe, Layout, ShoppingCart, Database, Gauge, Wrench,
  Search, Megaphone, Bot, PenTool, MousePointerClick,
  Smartphone, Tablet, Bell, MapPin, CreditCard, RefreshCw,
  Cloud, ShieldCheck, Waypoints, Briefcase, Headphones,
  Code2, AppWindow, Cpu, TrendingUp,
} from "lucide-react";

/**
 * The four service pages (/web-development, /digital-solutions, /app-development, /it-solutions) and the /services hub.
 * Each page has its own search title, description, keywords, headings and FAQs (also used for Google's FAQ data).
 * Project examples come from the Projects section of the home page; keep them in step.
 */
export const SERVICES = [
  {
    slug: "web-development",
    name: "Web Development",
    icon: Code2,
    accent: "from-blue-600 to-cyan-500",
    seoTitle: "Web Development Company in Perambalur",
    metaDescription:
      "Fast, SEO-friendly websites, e-commerce stores and web apps built with Next.js and React by DHEENEX TECHNOLOGY, Perambalur, Tamil Nadu.",
    keywords: [
      "web development company", "website development Perambalur", "web development Tamil Nadu", "website design company India",
      "Next.js development", "React web development", "e-commerce website development", "business website design", "Dheenex web development", "Dheenex Technology web development", "Dheenex Technology website design",
    ],
    h1: "Web Development Services",
    tagline: "Fast, secure and search-friendly websites and web apps that bring your business more enquiries.",
    summary: "Business websites, e-commerce stores, dashboards and custom web applications.",
    intro: [
      "Your website is often the first place a customer meets your business. DHEENEX TECHNOLOGY designs and develops websites that load quickly on every phone, explain what you do in plain words and make it easy for visitors to call, message or buy.",
      "From a five-page company website to an online store or a full web application with logins and dashboards, we write clean, modern code with Next.js, React and Node.js. Every site we hand over is mobile-friendly, set up for Google search and easy for your team to update.",
    ],
    offerings: [
      { icon: Globe, title: "Business & corporate websites", text: "A professional site that presents your company, services and contact details clearly, with forms and WhatsApp links that turn visitors into enquiries." },
      { icon: Layout, title: "Landing pages", text: "Focused pages for a product launch, an admission drive or an ad campaign, built to load instantly and convert." },
      { icon: ShoppingCart, title: "E-commerce websites", text: "Online stores with product catalogues, cart, secure payment gateways, order tracking and an admin panel to manage stock." },
      { icon: Database, title: "Custom web applications", text: "Portals, booking systems, CRMs and dashboards with user logins, roles and reports, built around how your business works." },
      { icon: Gauge, title: "Speed & SEO optimisation", text: "We fix slow pages, broken links and missing meta tags so your existing site ranks and performs better on Google." },
      { icon: Wrench, title: "Maintenance & support", text: "Hosting, backups, security updates and content changes handled for you after launch." },
    ],
    technologies: [
      { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "TypeScript", "HTML5 & CSS3"] },
      { group: "Backend", items: ["Node.js", "Express", "NestJS", "REST APIs", "GraphQL"] },
      { group: "Database", items: ["PostgreSQL", "MongoDB", "MySQL", "Prisma"] },
      { group: "Hosting & tools", items: ["Vercel", "AWS", "Cloudflare", "Git & GitHub", "Google Analytics"] },
    ],
    benefits: [
      { title: "More enquiries", text: "Clear calls to action, enquiry forms and WhatsApp buttons on every page." },
      { title: "Found on Google", text: "Search-friendly structure, page titles, sitemap and schema from day one." },
      { title: "Fast on every phone", text: "Optimised images and code so pages open quickly, even on slower networks." },
      { title: "Yours to grow", text: "You own the code and domain; new pages and features can be added any time." },
    ],
    process: [
      { title: "Discovery call", text: "We learn about your business, customers and goals, and agree the pages and features." },
      { title: "Design", text: "Wireframes and a visual design in your brand colours, reviewed with you before coding starts." },
      { title: "Development", text: "We build the site, connect forms, payments and integrations, and share a live preview link." },
      { title: "Testing & SEO", text: "Checks on phones, tablets and browsers, speed tuning, meta tags, sitemap and analytics." },
      { title: "Launch & support", text: "We go live on your domain, train your team and stay available for updates." },
    ],
    projects: [
      { title: "High-Performance E-Commerce", type: "Static e-commerce", text: "A fast storefront with a dynamic cart and secure checkout integration.", tech: ["Next.js", "Stripe", "Tailwind"] },
      { title: "Business Insights Dashboard", type: "Admin dashboard", text: "An admin dashboard with real-time charts and user management.", tech: ["React", "D3.js", "PostgreSQL"] },
      { title: "Enterprise CRM Solution", type: "Web application", text: "A custom CRM with lead management, automated follow-ups and sales forecasting.", tech: ["React", "Express", "PostgreSQL"] },
    ],
    faqs: [
      { q: "How much does a website cost?", a: "It depends on the number of pages and features. A business website costs far less than an online store or a custom web application. After a free discovery call we send a fixed written quote, so there are no surprises." },
      { q: "How long does it take to build a website?", a: "A simple business website is usually the quickest; e-commerce stores and custom applications take longer because of payments, logins and testing. We share a clear timeline with milestones in the quote." },
      { q: "Will my website work well on mobile phones?", a: "Yes. Every website we build is fully responsive and tested on phones, tablets and computers, because most of your visitors will arrive on a phone." },
      { q: "Do you make websites SEO-friendly?", a: "Yes. Each page gets its own title, description and headings, plus a sitemap, robots.txt, structured data and fast loading, which are the foundations Google looks for." },
      { q: "Can I update the website myself?", a: "Yes. We can add an easy admin panel or CMS for your content, and we show your team how to use it." },
      { q: "Do you work with clients outside Perambalur?", a: "Yes. We are based in Perambalur, Tamil Nadu and work with businesses across India over phone, WhatsApp and video calls." },
    ],
  },
  {
    slug: "digital-solutions",
    name: "Digital Solutions",
    icon: TrendingUp,
    accent: "from-violet-600 to-fuchsia-500",
    seoTitle: "Digital Marketing & SEO Services",
    metaDescription:
      "SEO, Google Business Profile, social media, ads and business automation from DHEENEX TECHNOLOGY to help customers find and choose you.",
    keywords: [
      "digital marketing company Perambalur", "SEO services Tamil Nadu", "digital solutions company", "social media marketing",
      "Google Business Profile optimisation", "Google Ads management", "business automation", "branding and design", "Dheenex digital marketing", "Dheenex Technology digital marketing", "Dheenex Technology SEO",
    ],
    h1: "Digital Solutions & Digital Marketing",
    tagline: "SEO, marketing and automation that help customers find you, trust you and choose you.",
    summary: "SEO, social media, ads, branding and business automation.",
    intro: [
      "A good website is only the start. Customers need to find it, trust it and act on it. Our digital solutions team helps businesses show up on Google, build a steady presence on social media and turn online interest into real enquiries.",
      "We also look at the work behind the scenes. Many small businesses still run on paper registers, spreadsheets and phone calls. We automate repetitive tasks such as enquiry follow-ups, invoices and reports so your team can spend more time with customers.",
    ],
    offerings: [
      { icon: Search, title: "Search engine optimisation (SEO)", text: "Keyword research, on-page SEO, technical fixes and content so your business ranks for the searches your customers make." },
      { icon: MapPin, title: "Google Business Profile & local SEO", text: "Set up and optimise your Google Maps listing, reviews and local citations to win customers near you." },
      { icon: Megaphone, title: "Social media marketing", text: "Content calendars, posts and reels for Instagram, Facebook and LinkedIn that keep your brand visible." },
      { icon: MousePointerClick, title: "Paid ads (Google & Meta)", text: "Targeted ad campaigns with clear budgets, landing pages and tracking, so you can see what each rupee brings back." },
      { icon: PenTool, title: "Branding & creative design", text: "Logos, brand colours, brochures, social media creatives and presentation designs that look consistent everywhere." },
      { icon: Bot, title: "Business automation & AI", text: "Automated follow-ups, WhatsApp and email workflows, chatbots and AI tools that save hours every week." },
    ],
    technologies: [
      { group: "Search & analytics", items: ["Google Search Console", "Google Analytics 4", "Google Tag Manager", "Google Business Profile"] },
      { group: "Advertising", items: ["Google Ads", "Meta Ads Manager", "LinkedIn Ads"] },
      { group: "Design", items: ["Figma", "Canva", "Adobe Illustrator", "Adobe Photoshop"] },
      { group: "Automation & AI", items: ["WhatsApp Business API", "Zapier", "n8n", "OpenAI & Claude APIs"] },
    ],
    benefits: [
      { title: "Found by local customers", text: "Rank on Google Search and Maps for the services you offer in your area." },
      { title: "Measurable results", text: "Monthly reports on traffic, leads and ad spend, in plain language." },
      { title: "A consistent brand", text: "The same look and message across your website, social media and print." },
      { title: "Time saved", text: "Automation takes routine follow-ups and paperwork off your team's plate." },
    ],
    process: [
      { title: "Audit", text: "We review your website, Google listing, social pages and competitors to find quick wins." },
      { title: "Strategy", text: "A clear plan with target keywords, channels, content themes and budget." },
      { title: "Set-up", text: "Tracking, Search Console, analytics, Google Business Profile and ad accounts configured correctly." },
      { title: "Execution", text: "Content, optimisation, campaigns and automations launched on an agreed schedule." },
      { title: "Report & improve", text: "Monthly reports and adjustments based on what brings in real enquiries." },
    ],
    projects: [
      { title: "DheeneX One", type: "SaaS platform", text: "Our own all-in-one platform for workforce, internships, learning and projects, with automated emails, reminders and reports.", tech: ["Automation", "Next.js", "NestJS"] },
      { title: "Enterprise CRM Solution", type: "Sales automation", text: "Lead management with automated follow-ups and sales forecasting for a growing sales team.", tech: ["React", "Express", "PostgreSQL"] },
      { title: "Business Insights Dashboard", type: "Analytics", text: "Real-time data visualisation that turns raw numbers into clear decisions.", tech: ["React", "D3.js", "PostgreSQL"] },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "SEO builds over time. Technical fixes and Google Business Profile improvements can help within weeks, while ranking for competitive searches usually takes a few months of steady work." },
      { q: "Do you guarantee first position on Google?", a: "No honest agency can guarantee a position, because Google decides rankings. We follow Google's guidelines, track progress every month and focus on the searches that bring real customers." },
      { q: "Which social media platforms should my business use?", a: "It depends on your customers. Instagram and Facebook suit most local and consumer businesses, while LinkedIn works better for B2B services. We recommend channels after the audit." },
      { q: "What is business automation?", a: "It means letting software handle repetitive work such as sending enquiry replies, reminders, invoices or daily reports, so nothing is missed and your team saves time." },
      { q: "Can you manage my Google and Facebook ads?", a: "Yes. We plan the campaigns, write the ads, build the landing pages and report on leads and cost every month. You pay the ad budget directly to Google or Meta." },
    ],
  },
  {
    slug: "app-development",
    name: "App Development",
    icon: AppWindow,
    accent: "from-emerald-600 to-teal-500",
    seoTitle: "Mobile App Development (Android & iOS)",
    metaDescription:
      "Android and iOS apps with React Native: customer, staff, booking and delivery apps with admin dashboards, by DHEENEX TECHNOLOGY.",
    keywords: [
      "mobile app development company", "app development Perambalur", "Android app development Tamil Nadu", "iOS app development India",
      "React Native app development", "cross-platform app development", "delivery app development", "booking app development", "Dheenex app development", "Dheenex Technology app development", "Dheenex Technology mobile apps",
    ],
    h1: "Mobile App Development Services",
    tagline: "Android and iOS apps your customers and staff will actually enjoy using.",
    summary: "Android and iOS apps with admin dashboards, payments and notifications.",
    intro: [
      "A mobile app keeps your business one tap away. DHEENEX TECHNOLOGY designs and builds Android and iOS apps for customers, staff and field teams, from booking and delivery apps to attendance, sales and service apps.",
      "We build cross-platform apps with React Native and Expo, so one codebase runs on both Android and iOS. That keeps cost and time down without giving up a smooth, native feel. Every app comes with a web admin dashboard to manage users, orders and content.",
    ],
    offerings: [
      { icon: Smartphone, title: "Android & iOS apps", text: "Cross-platform apps from one codebase, published to the Google Play Store and the Apple App Store." },
      { icon: Tablet, title: "Staff & field team apps", text: "Attendance, task, visit and sales apps with GPS check-in, photos and offline support for teams on the move." },
      { icon: ShoppingCart, title: "E-commerce & delivery apps", text: "Ordering, cart, payments and live order tracking for shops, restaurants and delivery services." },
      { icon: CreditCard, title: "Payments & bookings", text: "UPI and card payments, appointments, subscriptions and invoices built into the app." },
      { icon: Bell, title: "Push notifications & chat", text: "Timely alerts, reminders and in-app messages that bring users back." },
      { icon: RefreshCw, title: "App maintenance & updates", text: "OS updates, new features, crash monitoring and store releases after launch." },
    ],
    technologies: [
      { group: "Mobile", items: ["React Native", "Expo", "TypeScript", "Expo Router"] },
      { group: "Backend & APIs", items: ["Node.js", "NestJS", "Firebase", "REST APIs", "Socket.io"] },
      { group: "Data & maps", items: ["PostgreSQL", "MongoDB", "Google Maps", "Supabase"] },
      { group: "Release", items: ["Google Play Console", "App Store Connect", "EAS Build", "Sentry"] },
    ],
    benefits: [
      { title: "One app, two platforms", text: "Android and iOS from a single codebase, so you save time and budget." },
      { title: "Closer to customers", text: "Push notifications and a home-screen icon keep your brand in daily view." },
      { title: "Works on the move", text: "Offline-friendly features for staff and field teams with patchy networks." },
      { title: "Full control", text: "An admin dashboard to manage users, orders, content and reports." },
    ],
    process: [
      { title: "Idea & scope", text: "We turn your idea into a clear list of screens, users and features." },
      { title: "UI/UX design", text: "Clickable prototypes so you can try the app's flow before development." },
      { title: "Build & integrate", text: "App, backend and admin dashboard built in sprints with regular demo builds on your phone." },
      { title: "Test", text: "Testing on real Android and iOS devices, different screen sizes and network speeds." },
      { title: "Publish & support", text: "Play Store and App Store submission, launch support and ongoing updates." },
    ],
    projects: [
      { title: "Custom Logistics Portal", type: "Mobile-first app", text: "Real-time logistics tracking and fleet management for a transport business.", tech: ["React Native", "Node.js", "Socket.io"] },
      { title: "SwiftServe Delivery", type: "Delivery app", text: "On-demand delivery with real-time tracking and automated dispatching.", tech: ["React Native", "GraphQL", "AWS"] },
      { title: "Smart Cleaning Workflow", type: "App + dashboard", text: "A staff mobile app with an admin dashboard for central operations.", tech: ["Next.js", "Firebase", "Google Maps"] },
    ],
    faqs: [
      { q: "Do you build apps for both Android and iOS?", a: "Yes. We use React Native and Expo, so one codebase gives you both an Android and an iOS app with a native look and feel." },
      { q: "How much does it cost to develop a mobile app?", a: "Cost depends on the screens, features and integrations such as payments, maps or chat. We send a fixed quote after understanding your requirements on a free call." },
      { q: "Will you publish the app on the Play Store and App Store?", a: "Yes. We prepare the store listing, screenshots and privacy details and handle the submission. The app is published under your own developer account." },
      { q: "Do I also get an admin panel?", a: "Yes. Most apps need one, so we build a web dashboard to manage users, orders, content and reports alongside the app." },
      { q: "Can you update or fix an existing app?", a: "Yes. We review the existing code, fix bugs, update it for the latest Android and iOS versions and add new features." },
    ],
  },
  {
    slug: "it-solutions",
    name: "IT Solutions",
    icon: Cpu,
    accent: "from-amber-500 to-orange-500",
    seoTitle: "IT Solutions & Custom Software",
    metaDescription:
      "Custom software, CRM and ERP, cloud hosting, integrations and IT support from DHEENEX TECHNOLOGY, an IT company in Perambalur, Tamil Nadu.",
    keywords: [
      "IT solutions company", "IT company Perambalur", "software company Tamil Nadu", "custom software development India",
      "CRM development", "ERP software development", "cloud hosting and DevOps", "SaaS development", "Dheenex IT solutions", "Dheenex Technology IT solutions", "Dheenex Technology software",
    ],
    h1: "IT Solutions & Custom Software",
    tagline: "Software, cloud and support that keep your business running smoothly and securely.",
    summary: "Custom software, CRM/ERP, cloud, integrations and IT support.",
    intro: [
      "As a business grows, spreadsheets and separate tools start to slow it down. DHEENEX TECHNOLOGY builds custom software that brings your sales, staff, stock, billing and reports into one secure system made for the way you work.",
      "We also take care of the technology underneath: cloud hosting, backups, security, integrations with the tools you already use, and ongoing support. We built DheeneX One, our own SaaS platform, so we know what it takes to run reliable software every day.",
    ],
    offerings: [
      { icon: Briefcase, title: "Custom business software", text: "CRM, ERP, HRMS, billing, inventory and school or college management systems built around your workflow." },
      { icon: AppWindow, title: "SaaS product development", text: "Multi-tenant SaaS platforms with subscriptions, roles and dashboards, from idea to launch." },
      { icon: Cloud, title: "Cloud hosting & DevOps", text: "Deployment on AWS, Vercel or Supabase with automatic backups, monitoring and scaling." },
      { icon: Waypoints, title: "API & system integration", text: "Connect payment gateways, WhatsApp, SMS, email, accounting and third-party tools to your software." },
      { icon: ShieldCheck, title: "Security & data protection", text: "Secure logins, role-based access, encrypted data and regular security updates." },
      { icon: Headphones, title: "IT support & maintenance", text: "Bug fixes, updates, user support and small improvements under a monthly plan." },
    ],
    technologies: [
      { group: "Application", items: ["Node.js", "NestJS", "Next.js", "React", "TypeScript"] },
      { group: "Data", items: ["PostgreSQL", "Prisma", "Supabase", "MongoDB", "Redis"] },
      { group: "Cloud & DevOps", items: ["AWS", "Vercel", "Docker", "GitHub Actions"] },
      { group: "Integrations", items: ["Razorpay", "Stripe", "WhatsApp API", "SMTP email", "Google Workspace"] },
    ],
    benefits: [
      { title: "Everything in one place", text: "Sales, staff, stock and reports in one system instead of many spreadsheets." },
      { title: "Secure by design", text: "Role-based access, backups and audit logs protect your business data." },
      { title: "Scales with you", text: "Cloud infrastructure that grows from ten users to thousands." },
      { title: "A partner, not a vendor", text: "Ongoing support from the same team that built your system." },
    ],
    process: [
      { title: "Requirement study", text: "We map your current process, pain points and the reports you need." },
      { title: "Solution design", text: "Modules, user roles, data structure and integrations planned and agreed with you." },
      { title: "Agile development", text: "Built in short sprints with a working demo at the end of each one." },
      { title: "Data migration & training", text: "Your existing data moved in safely and your team trained on the new system." },
      { title: "Go-live & support", text: "Launch on secure cloud hosting, then monitoring, updates and support." },
    ],
    projects: [
      { title: "DheeneX One", type: "SaaS platform", text: "Our own multi-tenant platform for workforce, payroll, internships, learning and projects.", tech: ["Next.js", "NestJS", "PostgreSQL"] },
      { title: "Enterprise CRM Solution", type: "Custom CRM", text: "Multi-tier lead management, automated follow-ups and sales forecasting.", tech: ["React", "Express", "PostgreSQL"] },
      { title: "Smart Cleaning Workflow", type: "Operations system", text: "A connected mobile app and admin dashboard for day-to-day operations.", tech: ["Next.js", "Firebase", "Google Maps"] },
    ],
    faqs: [
      { q: "What kind of software can you build?", a: "CRM, ERP, HRMS and payroll, billing and inventory, school and college management, booking systems and complete SaaS products. If your team does it on paper or in spreadsheets today, it can usually be turned into software." },
      { q: "Is custom software better than ready-made software?", a: "Ready-made tools are fine for common needs. Custom software makes sense when your process is unique, when you are paying for many tools that don't talk to each other, or when you want to own the system and its data." },
      { q: "Where will my software and data be hosted?", a: "On secure cloud platforms such as AWS, Vercel or Supabase, with automatic backups. We can also deploy to your own cloud account." },
      { q: "Can you connect the software with tools we already use?", a: "Yes. We integrate payment gateways, WhatsApp, SMS, email, accounting software and other tools through their APIs." },
      { q: "Do you provide support after the project is delivered?", a: "Yes. We offer monthly support plans covering bug fixes, updates, backups and small improvements." },
    ],
  },
];

export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);

/** Hub page copy (/services). */
export const SERVICES_HUB = {
  seoTitle: "Services: Web, App, Digital & IT Solutions",
  metaDescription:
    "DHEENEX TECHNOLOGY services: web development, mobile apps, digital marketing and SEO, and IT solutions for businesses across India.",
  keywords: ["Dheenex services", "Dheenex Technology services", "Dheenex Technology", "IT services company Perambalur", "web and app development company", "digital marketing and SEO", "custom software development", "IT solutions Tamil Nadu"],
};
