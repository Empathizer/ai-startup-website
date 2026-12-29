import type { IconName } from "@/components/ServiceIcon";

// ─────────────────────────────────────────────────────────────
// Edit this file to change the company name, URL, contact info,
// services and FAQ across the whole site (and its SEO tags).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Programmers Fleet",
  tagline: "Custom software, apps, ecommerce and AI, built to last",
  description:
    "Software house that designs, builds and maintains bespoke software, web and mobile apps, ecommerce stores and AI agents, with DevOps and ongoing support.",
  // The live address, used for Google (canonical links), the sitemap and link previews.
  // programmersfleet.com redirects to www, so www is the main address. NEXT_PUBLIC_SITE_URL overrides it.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.programmersfleet.com",
  email: "programmersfleet@gmail.com",
  // Phone and WhatsApp share one number. `tel` is the dialable form, `whatsapp` the wa.me form.
  phone: { display: "+92 337 044 3398", tel: "+923370443398", whatsapp: "923370443398" },
  // Postal address, shown in the footer and on the contact page and sent to Google (LocalBusiness data).
  address: {
    street: "1st Floor, Plaza 48, Hassan Commercial, Gate 4, Al Rehman Garden Phase 2",
    city: "Lahore",
    postalCode: "54000",
    country: "Pakistan",
    countryCode: "PK",
  },
  // Square logo for Google and structured data (served from src/app/icon.png).
  logo: "/icon.png",
  socials: {
    linkedin: "https://www.linkedin.com/company/programmers-fleet/",
    facebook: "https://www.facebook.com/profile.php?id=61597854104072",
    instagram: "https://www.instagram.com/programmersfleet/",
    x: "https://x.com/programersfleet",
    youtube: "https://www.youtube.com/@ProgrammersFleet",
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

// Our services: the header dropdown, the "Our services" list on the home page and the cards on /services.
// - `column` (1–3) picks the dropdown column; groups show in the order listed here.
// - A group with no `items` shows as a single heading link.
// - Each group has its own page at /services/<id> (content in src/lib/details.ts); sub-services jump to their section on it.
// To remove a service, delete its line; to remove a whole group, delete its block.
type MenuGroup = {
  column: 1 | 2 | 3;
  id: string;
  icon: IconName; // line icon on the service cards (src/components/ServiceIcon.tsx)
  title: string;
  body: string; // card text on the home page and /services
  href: string;
  items: { label: string; href: string }[];
};

export const serviceMenu: MenuGroup[] = [
  {
    column: 1,
    id: "bespoke-software",
    icon: "bespoke",
    title: "Bespoke Software Development",
    body: "Custom software designed around your exact business processes: SaaS products, ERP systems, CRMs and enterprise business apps.",
    href: "/services/bespoke-software",
    items: [
      { label: "SaaS Development", href: "/services/bespoke-software#saas-development" },
      { label: "ERP Development", href: "/services/bespoke-software#erp-development" },
      { label: "CRM Development", href: "/services/bespoke-software#crm-development" },
      { label: "Enterprise Business Apps", href: "/services/bespoke-software#enterprise-business-apps" },
    ],
  },
  {
    column: 1,
    id: "application-development",
    icon: "application",
    title: "Application Development",
    body: "Web, mobile and cloud-native apps with the integrations your business needs, built to be fast, secure and easy to use.",
    href: "/services/application-development",
    items: [
      { label: "Web App Development", href: "/services/application-development#web-app-development" },
      { label: "Mobile App Development", href: "/services/application-development#mobile-app-development" },
      { label: "Cloud-Native Apps & Integrations", href: "/services/application-development#cloud-native-apps-and-integrations" },
    ],
  },
  {
    column: 1,
    id: "cybersecurity",
    icon: "security",
    title: "Cybersecurity",
    body: "Security reviews, penetration testing, secure cloud setup and monitoring that keep your software and customer data safe.",
    href: "/services/cybersecurity",
    items: [],
  },
  {
    column: 1,
    id: "innovation-lab",
    icon: "innovation",
    title: "Innovation Lab",
    body: "Fast prototypes and proofs of concept with new technology, so you can test an idea before investing in it.",
    href: "/services/innovation-lab",
    items: [],
  },
  {
    column: 2,
    id: "ai-services",
    icon: "ai",
    title: "AI Services",
    body: "AI agents, automation, chatbots and LLM-powered features, from first strategy to working systems connected to your data.",
    href: "/services/ai-services",
    items: [
      { label: "AI Readiness & Adoption", href: "/services/ai-services#ai-readiness-and-adoption" },
      { label: "GenAI & LLM Apps", href: "/services/ai-services#genai-and-llm-apps" },
      { label: "AI Agents", href: "/services/ai-services#ai-agents" },
      { label: "AI Automation", href: "/services/ai-services#ai-automation" },
      { label: "AI Solutions", href: "/services/ai-services#ai-solutions" },
    ],
  },
  {
    column: 2,
    id: "ecommerce-design",
    icon: "ecommerce",
    title: "Ecommerce & Design",
    body: "Shopify and WordPress stores, digital strategy and UI/UX design that turn visitors into loyal customers.",
    href: "/services/ecommerce-design",
    items: [
      { label: "Online Store Development", href: "/services/ecommerce-design#online-store-development" },
      { label: "Shopify Development", href: "/services/ecommerce-design#shopify-development" },
      { label: "WordPress Development", href: "/services/ecommerce-design#wordpress-development" },
      { label: "Digital Strategy & Roadmaps", href: "/services/ecommerce-design#digital-strategy-and-roadmaps" },
      { label: "UI/UX Design", href: "/services/ecommerce-design#ui-ux-design" },
    ],
  },
  {
    column: 3,
    id: "cloud-devops",
    icon: "devops",
    title: "Cloud & DevOps",
    body: "Cloud migration, CI/CD pipelines, managed hosting and infrastructure setup, so you release faster with less downtime.",
    href: "/services/cloud-devops",
    items: [
      { label: "Cloud Migration", href: "/services/cloud-devops#cloud-migration" },
      { label: "DevOps Services", href: "/services/cloud-devops#devops-services" },
      { label: "Managed Cloud Hosting", href: "/services/cloud-devops#managed-cloud-hosting" },
      { label: "IT Infrastructure Setup", href: "/services/cloud-devops#it-infrastructure-setup" },
    ],
  },
  {
    column: 3,
    id: "outsourcing-teams",
    icon: "team",
    title: "Outsourcing & Teams",
    body: "Dedicated developers, customer support, digital marketing, bookkeeping and recruitment teams that work as an extension of yours.",
    href: "/services/outsourcing-teams",
    items: [
      { label: "Dedicated Developers", href: "/services/outsourcing-teams#dedicated-developers" },
      { label: "Customer Support Desk", href: "/services/outsourcing-teams#customer-support-desk" },
      { label: "Digital Marketing", href: "/services/outsourcing-teams#digital-marketing" },
      { label: "Bookkeeping & Accounts", href: "/services/outsourcing-teams#bookkeeping-and-accounts" },
      { label: "Legal Back-Office Support", href: "/services/outsourcing-teams#legal-back-office-support" },
      { label: "Tech Hiring & Recruitment", href: "/services/outsourcing-teams#tech-hiring-and-recruitment" },
    ],
  },
  {
    column: 3,
    id: "support-maintenance",
    icon: "support",
    title: "Support and Maintenance",
    body: "Bug fixes, security updates, performance tuning and new features, so your software keeps running and improving after launch.",
    href: "/services/support-maintenance",
    items: [],
  },
];

// How we work: the standard Agile development methodology (terms kept as the methodology names them).
export const agile = {
  title: "Agile Development Methodology",
  phases: [
    { title: "Brainstorm", note: "Requirement Analysis" },
    { title: "Design", note: "Design Document & Prototype" },
    { title: "Development", note: "Iteration, Demo & Feedback" },
    { title: "Quality Assurance", note: "Identify defects & Resolve Bugs" },
    { title: "Deployment", note: "Production and Technical Support" },
  ],
  delivered: { title: "Delivered to Client", note: "All Functionality Done" },
  next: { title: "Next Iteration", note: "If some errors are there" },
};

// Projects & products on the home page.
// The entries marked `sample: true` are placeholders that show a "Sample" badge: replace them with real work
// (or delete them) before launch. Photos go in /public/work/<id>.jpg (or .png/.webp); without one a gradient shows.
// `href` is optional: add a case-study page or live link when you have one.
export type WorkItem = {
  id: string;
  title: string;
  category: string; // industry or product type
  summary: string;
  href?: string;
  apps?: { ios?: string; android?: string }; // app store pages, shown as badges on the card
  sample?: boolean;
};

export const projects: WorkItem[] = [
  { id: "fleetxchange", title: "FleetXchange", category: "Logistics · Freight platform", summary: "Botswana freight platform with web, iOS and Android apps: post a load, get bids from verified transporters, track the trip live and pay by card or cash.", href: "https://fleetxchange.africa", apps: { ios: "https://apps.apple.com/bw/app/id6789986793", android: "https://play.google.com/store/apps/details?id=africa.fleetxchange.app" } },
  { id: "babahub", title: "BabaHub", category: "Ecommerce · Marketplace", summary: "South African online marketplace with web, iOS and Android apps and a Seller Central portal: two dozen departments, app-only deals, order tracking and PayFast checkout.", href: "https://babahub.co", apps: { ios: "https://apps.apple.com/za/app/babahub/id6771495435", android: "https://play.google.com/store/apps/details?id=com.eapp.babhubza" } },
  { id: "ship-sense", title: "Supply Chain AI", category: "Logistics · Machine learning", summary: "Predicts whether an order will ship late from its shipping and order details, with a confidence score and an AI assistant.", href: "https://ship-sense.vercel.app" },
  { id: "legend-erp", title: "Legend Tailor ERP", category: "Desktop app · ERP", summary: "Offline-first desktop ERP for each tailoring branch: customers, made-to-measure bookings through manufacturing to delivery, expenses, profit reports, audit trail and A4 or thermal printing." },
  { id: "petwealth", title: "Petwealth", category: "Pet health · Ecommerce", summary: "Online store for at-home PCR health test kits for dogs and cats, with vet-reviewed results in 24–48 hours.", href: "https://petwealth.com" },
  { id: "aima", title: "AIMA", category: "Ecommerce · Printing & signage", summary: "Online store for LED lighting, aluminium profiles, displays, printing machines and inks, with search, wishlist, order tracking and returns.", href: "https://aima-ecommerce.vercel.app" },
  { id: "wahat", title: "Wahat Al Hijaz Marble", category: "Construction · Natural stone", summary: "Website for a marble and granite fabricator in Sharjah, UAE, with a factory in Kuwait: stone collections, recent projects, company certificates and WhatsApp orders.", href: "https://wahatalhijazmarble.com" },
  { id: "marblepk", title: "Marble Pk", category: "Ecommerce · Marble & interiors", summary: "Online catalogue and shop for a Pakistani natural-marble company: stairs, claddings, floors, fireplaces, mosaic art and vanity tops, with design articles and WhatsApp enquiries.", href: "https://marblepk.com" },
  { id: "field-book", title: "Cadastral Field Book", category: "Civil engineering · Surveying", summary: "Training simulator for recording cadastral survey measurements with RTK GPS and double-polar methods.", href: "https://field-book-alpha.vercel.app" },
  { id: "legend", title: "Legend Tailor", category: "Fashion · Bespoke tailoring", summary: "Website and shop for a South African tailor: custom suits, fabric selection, online sizing, appointments and five store locations.", href: "https://legendtailorsa.co.za" },
  { id: "kingsmen", title: "Kingsmen Tailor", category: "Fashion · Bespoke tailoring", summary: "Website for a Johannesburg tailor with tailored suits, shirts and wedding wear, an online atelier, appointment booking and store locations.", href: "https://kingsmentailorsa.com" },
  { id: "truesofts", title: "TrueSofts", category: "Company website · IT services", summary: "Marketing site for a software company offering web, mobile, SaaS, AI and blockchain development.", href: "https://truesofts-nine.vercel.app" },
];

export const products: WorkItem[] = [
  { id: "geoaxis", title: "GeoAxis", category: "Civil engineering · Land surveying", summary: "Cadastral survey platform for Botswana surveyors: import field data, adjust traverses, generate DSM-compliant survey diagrams and plans, and map 4,000+ national reference marks.", href: "https://geoaxis-omega.vercel.app" },
  { id: "ted-studio", title: "Ted Studio", category: "Creative tools · AI editing", summary: "Browser-based AI photo and video editor: erase objects, remove backgrounds, edit by text prompt, trim clips and turn photos into video.", href: "https://tedstudio-lemon.vercel.app" },
  { id: "visitor-ms", title: "VisitorMS", category: "Security · Visitor management", summary: "Multi-tenant platform for checking visitors in and out, verifying IDs with a phone camera, managing blacklists and reporting.", href: "https://visitor-management-sa.vercel.app" },
  { id: "vertumnus", title: "Vertumnus", category: "Desktop app · Creator tools", summary: "Real-time AI voice effects for streamers, gamers and content creators on Windows and macOS, delivered as a virtual microphone for Discord, OBS and games." },
];

// Order of the "Projects" tab, which lists everything: the work most likely to impress clients comes first.
export const featuredOrder = [
  "fleetxchange", "babahub", "geoaxis", "ship-sense", "ted-studio", "legend-erp", "visitor-ms",
  "petwealth", "wahat", "aima", "marblepk", "vertumnus", "field-book", "legend", "kingsmen", "truesofts",
];

export const faqs = [
  {
    q: "What does Programmers Fleet do?",
    a: "We are a software house. We build bespoke software, web, mobile and desktop applications, ecommerce stores, AI solutions and AI agents, and business automation. We also provide DevOps, professional services, and support and maintenance after launch.",
  },
  {
    q: "How long does a project take?",
    a: "A website or online store usually takes 2–6 weeks. Custom software, applications and AI agents typically take 1–4 months, depending on features and integrations. We give you a clear timeline before we start.",
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Yes. We work with early-stage startups and established companies, and we scope each project to fit your budget and goals.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer maintenance and support plans covering bug fixes, updates, hosting and new features.",
  },
  {
    q: "Is my data and code safe?",
    a: "Yes. We follow security best practices, sign NDAs on request, and you own the source code we write for you.",
  },
];

// Industries in the header dropdown and on /industries. Broad groups, so every client fits one.
// Each has its own page at /industries/<id> (content in src/lib/details.ts).
// Delete a line to remove an industry.
export const industries = [
  { id: "healthcare", icon: "healthcare" as const, title: "Healthcare", body: "Hospitals, clinics, pharmacies and health startups: patient portals, telehealth, clinic management and secure medical records." },
  { id: "finance", icon: "finance" as const, title: "Finance & Insurance", body: "Banks, fintechs, lenders and insurers: payments, wallets, lending, policy and claims systems built with security and compliance in mind." },
  { id: "retail", icon: "retail" as const, title: "Retail & Ecommerce", body: "Brands, shops and marketplaces: online stores, inventory and order management, loyalty programs and personalized shopping." },
  { id: "education", icon: "education" as const, title: "Education", body: "Schools, universities and training companies: learning platforms, online courses and student and staff portals." },
  { id: "industrial", icon: "industrial" as const, title: "Manufacturing & Logistics", body: "Factories, distributors, transport and energy companies: ERP, production and fleet tracking, warehouses and field service apps." },
  { id: "real-estate-hospitality", icon: "property" as const, title: "Real Estate & Hospitality", body: "Property, travel, hotel and restaurant businesses: listings, bookings, rentals and guest experience apps." },
  { id: "startups-enterprises", icon: "rocket" as const, title: "Startups & Enterprises", body: "From founders building an MVP to established companies, agencies, professional firms and nonprofits modernizing how they work." },
];

/** One-line postal address, e.g. for the footer. */
export const fullAddress = `${site.address.street}, ${site.address.city} ${site.address.postalCode}, ${site.address.country}`;

/** WhatsApp chat link to the company number, with a ready-made first message. */
export function whatsappLink(text = `Hi ${site.name}, I'd like to discuss a project.`) {
  return `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(text)}`;
}
