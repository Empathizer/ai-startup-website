// ─────────────────────────────────────────────────────────────
// Content for each service page (/services/<id>) and industry page (/industries/<id>).
// The `id`s match `serviceMenu` and `industries` in src/lib/site.ts.
//
// Numbers here (weeks, effort shares) are TYPICAL ESTIMATES shown as guidance,
// labelled "typical" on the page. Adjust them to match how your team really works.
// ─────────────────────────────────────────────────────────────

export type Step = { title: string; body: string };
export type Phase = { phase: string; start: number; end: number }; // weeks, start inclusive, end exclusive
export type Share = { label: string; value: number }; // percent; a list adds up to 100
export type Faq = { q: string; a: string };

export type ServiceDetail = {
  tagline: string;
  intro: string;
  offerings: Step[]; // titles that match a sub-service in the menu get linked from it
  benefits: Step[];
  process: Step[];
  timeline: Phase[];
  effort: Share[];
  tech: { category: string; items: string[] }[];
  faqs: Faq[];
  industries: string[];
};

export type IndustryDetail = {
  tagline: string;
  intro: string;
  challenges: { challenge: string; solution: string }[];
  useCases: { title: string; body: string; weeks: [number, number] }[];
  flow: { inputs: string[]; core: string; outputs: string[] };
  standards: { name: string; what: string }[];
  services: string[];
  faqs: Faq[];
};

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Shared by every service page and the home page.
export const engagementModels = [
  {
    name: "Fixed price",
    bestFor: "Clear, well-defined scope",
    billing: "Agreed price per milestone",
    flexibility: "Low: changes go through a change request",
    involvement: "Milestone reviews",
  },
  {
    name: "Dedicated team",
    bestFor: "Long-term products and roadmaps",
    billing: "Monthly per team member",
    flexibility: "High: you set priorities every sprint",
    involvement: "Daily or weekly, like your own team",
  },
  {
    name: "Time & materials",
    bestFor: "Evolving scope, R&D and MVPs",
    billing: "Hours actually worked",
    flexibility: "High: scope can change at any time",
    involvement: "Sprint demos and planning",
  },
];

export const technologies = [
  "React", "Next.js", "Node.js", "TypeScript", "Python", "Laravel", ".NET", "Flutter", "React Native",
  "Swift", "Kotlin", "PostgreSQL", "MongoDB", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes",
  "Terraform", "OpenAI", "Claude", "LangChain", "Shopify", "WordPress", "Figma", "Stripe",
];

const standardProcess: Step[] = [
  { title: "Discover", body: "Workshops to understand goals, users and constraints." },
  { title: "Plan", body: "Scope, architecture, timeline and a fixed budget range." },
  { title: "Design", body: "Wireframes and a clickable prototype you can test." },
  { title: "Build", body: "Two-week sprints with a working demo every time." },
  { title: "Launch & grow", body: "Release, monitor and keep improving with you." },
];

export const serviceDetails: Record<string, ServiceDetail> = {
  "bespoke-software": {
    tagline: "Software shaped around the way your business actually runs, not the other way round.",
    intro:
      "Off-the-shelf tools force you to change your process to fit them. We build software that fits your process instead, from a focused internal tool to a full SaaS product, with clean code that you own outright.",
    offerings: [
      { title: "SaaS Development", body: "Multi-tenant products with subscriptions, user roles, billing and analytics, ready to sell from day one." },
      { title: "ERP Development", body: "One system for inventory, purchasing, finance and HR, so departments stop working in separate spreadsheets." },
      { title: "CRM Development", body: "Pipelines, customer history and automated follow-ups designed around how your sales team actually sells." },
      { title: "Enterprise Business Apps", body: "Portals, approval workflows and internal tools that connect the systems you already use." },
    ],
    benefits: [
      { title: "Fits your process", body: "Every screen and rule is built around how your team works." },
      { title: "You own the code", body: "No per-seat licence fees and no vendor lock-in." },
      { title: "Scales with you", body: "An architecture planned for more users, data and features." },
      { title: "Connects everything", body: "APIs and integrations with your existing tools." },
    ],
    process: standardProcess,
    timeline: [
      { phase: "Discovery", start: 0, end: 2 },
      { phase: "UX & prototype", start: 1, end: 4 },
      { phase: "Core build", start: 3, end: 12 },
      { phase: "Integrations", start: 8, end: 13 },
      { phase: "Testing & QA", start: 10, end: 14 },
      { phase: "Launch", start: 14, end: 15 },
    ],
    effort: [
      { label: "Discovery & design", value: 15 },
      { label: "Development", value: 50 },
      { label: "Integrations", value: 15 },
      { label: "Testing & QA", value: 15 },
      { label: "Launch", value: 5 },
    ],
    tech: [
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "Laravel", ".NET", "Python"] },
      { category: "Data", items: ["PostgreSQL", "MySQL", "Redis", "MongoDB"] },
      { category: "Infrastructure", items: ["AWS", "Azure", "Docker", "GitHub Actions"] },
      { category: "Business platforms", items: ["Salesforce", "Oracle", "Microsoft 365", "Power BI"] },
    ],
    faqs: [
      { q: "Should I build custom software or buy an existing tool?", a: "If an existing tool covers 80% of your needs without workarounds, buy it. Build when your process is a competitive advantage, when licence costs grow with every user, or when you need several tools to talk to each other." },
      { q: "Can you replace our old system without stopping the business?", a: "Yes. We usually migrate in stages, running the new system alongside the old one and moving data and teams over one module at a time." },
      { q: "Who owns the code?", a: "You do. The full source code, documentation and access to every account are handed over to you." },
    ],
    industries: ["finance", "industrial", "startups-enterprises"],
  },

  "application-development": {
    tagline: "Fast, secure web and mobile apps that people enjoy using every day.",
    intro:
      "From a customer-facing mobile app to a complex web platform, we design, build and launch applications that load fast, work on every device and are easy to keep improving.",
    offerings: [
      { title: "Web App Development", body: "Responsive web applications and dashboards built with modern frameworks and great performance scores." },
      { title: "Mobile App Development", body: "iOS and Android apps, native or cross-platform, published and supported on the App Store and Google Play." },
      { title: "Cloud-Native Apps & Integrations", body: "Scalable apps built for the cloud, connected to payment, CRM, ERP and third-party APIs." },
    ],
    benefits: [
      { title: "Every device", body: "One consistent experience on phones, tablets and desktops." },
      { title: "Built for speed", body: "Fast load times that help both users and SEO." },
      { title: "Secure by default", body: "Authentication, encryption and security testing built in." },
      { title: "Ready to grow", body: "Cloud infrastructure that scales up as your users do." },
    ],
    process: standardProcess,
    timeline: [
      { phase: "Discovery", start: 0, end: 2 },
      { phase: "UI/UX design", start: 1, end: 5 },
      { phase: "App development", start: 4, end: 13 },
      { phase: "APIs & integrations", start: 6, end: 12 },
      { phase: "Testing", start: 10, end: 14 },
      { phase: "Store release", start: 14, end: 16 },
    ],
    effort: [
      { label: "Design", value: 20 },
      { label: "Frontend & mobile", value: 35 },
      { label: "Backend & APIs", value: 25 },
      { label: "Testing & QA", value: 15 },
      { label: "Release", value: 5 },
    ],
    tech: [
      { category: "Web", items: ["React", "Next.js", "Vue", "TypeScript"] },
      { category: "Mobile", items: ["Flutter", "React Native", "Swift", "Kotlin"] },
      { category: "Backend", items: ["Node.js", "Python", "Laravel", "GraphQL"] },
      { category: "Cloud", items: ["AWS", "Firebase", "Google Cloud", "Vercel"] },
    ],
    faqs: [
      { q: "Native or cross-platform?", a: "Cross-platform (Flutter or React Native) is faster and cheaper for most apps. We recommend native when you need heavy device features or the best possible performance." },
      { q: "Do you publish the app to the stores?", a: "Yes. We prepare store listings, handle review feedback and publish to the App Store and Google Play under your account." },
      { q: "Can you take over an existing app?", a: "Yes. We start with a code and security review, then fix the most important issues before adding new features." },
    ],
    industries: ["retail", "healthcare", "startups-enterprises"],
  },

  cybersecurity: {
    tagline: "Find and fix weaknesses before attackers do, and keep your data safe after launch.",
    intro:
      "Security can't be added at the end. We review your apps and cloud setup, fix what we find, and help you put the habits and monitoring in place that keep you secure over time.",
    offerings: [
      { title: "Security audits", body: "A review of your code, infrastructure and access controls, with a prioritized list of fixes." },
      { title: "Penetration testing", body: "Controlled, authorized attacks on your web apps and APIs to find real, exploitable issues." },
      { title: "Secure cloud setup", body: "Least-privilege access, encryption, backups and network rules configured properly." },
      { title: "Monitoring & response", body: "Alerts, logging and a clear plan for what to do when something goes wrong." },
    ],
    benefits: [
      { title: "Lower risk", body: "Known weaknesses fixed in order of real impact." },
      { title: "Customer trust", body: "Show clients and partners that their data is protected." },
      { title: "Compliance ready", body: "Evidence and controls that support audits and regulations." },
      { title: "Faster response", body: "Know quickly when something is wrong, and what to do." },
    ],
    process: [
      { title: "Scope", body: "Agree what is tested, when, and the rules of engagement." },
      { title: "Assess", body: "Automated scanning plus manual testing by engineers." },
      { title: "Report", body: "Clear findings ranked by severity, with evidence." },
      { title: "Fix", body: "We fix the issues or guide your team through it." },
      { title: "Retest & monitor", body: "Confirm fixes and keep watch going forward." },
    ],
    timeline: [
      { phase: "Scoping", start: 0, end: 1 },
      { phase: "Automated scans", start: 1, end: 2 },
      { phase: "Manual testing", start: 1, end: 4 },
      { phase: "Report", start: 4, end: 5 },
      { phase: "Fixes", start: 5, end: 8 },
      { phase: "Retest", start: 8, end: 9 },
    ],
    effort: [
      { label: "Scoping", value: 10 },
      { label: "Testing", value: 40 },
      { label: "Reporting", value: 15 },
      { label: "Fixes", value: 25 },
      { label: "Retest", value: 10 },
    ],
    tech: [
      { category: "Testing", items: ["OWASP ZAP", "Burp Suite", "Nmap", "Snyk"] },
      { category: "Cloud security", items: ["AWS IAM", "Azure Defender", "Cloudflare", "Vault"] },
      { category: "Monitoring", items: ["Sentry", "Grafana", "Datadog", "ELK Stack"] },
      { category: "Frameworks", items: ["OWASP Top 10", "ISO 27001", "SOC 2", "GDPR"] },
    ],
    faqs: [
      { q: "Will testing break our live system?", a: "No. We agree the scope and timing with you first, test on staging where possible and avoid anything destructive on production." },
      { q: "How often should we test?", a: "At least once a year and after every major release or infrastructure change." },
      { q: "Do you also fix the issues?", a: "Yes. We can fix them ourselves or work with your developers and then retest." },
    ],
    industries: ["finance", "healthcare", "startups-enterprises"],
  },

  "innovation-lab": {
    tagline: "Test bold ideas quickly, with working prototypes instead of slide decks.",
    intro:
      "Not sure whether a new technology is worth the investment? Our innovation lab builds fast proofs of concept, so you can see real results with real data before committing a full budget.",
    offerings: [
      { title: "Proofs of concept", body: "A working prototype in weeks that answers one important question." },
      { title: "AI & LLM experiments", body: "Try generative AI on your own data and measure whether it actually helps." },
      { title: "IoT & connected devices", body: "Sensors, dashboards and device apps to test connected products." },
      { title: "AR, VR & new interfaces", body: "Explore new ways for customers to see and use your products." },
    ],
    benefits: [
      { title: "Low risk", body: "Small, fixed budgets before any big commitment." },
      { title: "Real evidence", body: "Decide based on results, not guesses." },
      { title: "Speed", body: "From idea to demo in a few weeks." },
      { title: "Clear next step", body: "A roadmap for scaling the ideas that work." },
    ],
    process: [
      { title: "Idea", body: "Pick the one question the prototype must answer." },
      { title: "Design", body: "Define success metrics and a lean scope." },
      { title: "Prototype", body: "Build the smallest version that proves the point." },
      { title: "Test", body: "Try it with real users and real data." },
      { title: "Decide", body: "Scale it, change it, or stop with confidence." },
    ],
    timeline: [
      { phase: "Idea workshop", start: 0, end: 1 },
      { phase: "Research", start: 0, end: 2 },
      { phase: "Prototype build", start: 1, end: 5 },
      { phase: "User testing", start: 4, end: 6 },
      { phase: "Results & roadmap", start: 6, end: 7 },
    ],
    effort: [
      { label: "Research", value: 15 },
      { label: "Prototype", value: 50 },
      { label: "Testing", value: 20 },
      { label: "Roadmap", value: 15 },
    ],
    tech: [
      { category: "AI", items: ["OpenAI", "Claude", "LangChain", "Hugging Face"] },
      { category: "IoT", items: ["MQTT", "Raspberry Pi", "Arduino", "AWS IoT"] },
      { category: "Immersive", items: ["Unity", "WebXR", "Three.js", "ARKit"] },
      { category: "Rapid build", items: ["Next.js", "Python", "Supabase", "Figma"] },
    ],
    faqs: [
      { q: "What if the prototype shows the idea won't work?", a: "That is a successful result too. You learn it for a small cost instead of after a full build." },
      { q: "Can a prototype become the real product?", a: "Parts of it can. We tell you clearly which pieces are production-ready and which should be rebuilt." },
    ],
    industries: ["startups-enterprises", "industrial", "retail"],
  },

  "ai-services": {
    tagline: "Put AI to work on real tasks: answering, deciding and automating across your business.",
    intro:
      "We help you find where AI genuinely pays off, then build it properly: agents, assistants and automations connected to your data and systems, with guardrails and human review where it matters.",
    offerings: [
      { title: "AI Readiness & Adoption", body: "Find the highest-value use cases, check your data, and plan a safe rollout." },
      { title: "GenAI & LLM Apps", body: "Assistants, search and content tools built on leading language models and your own knowledge." },
      { title: "AI Agents", body: "Agents that complete multi-step tasks such as support, sales follow-up and back-office work." },
      { title: "AI Automation", body: "Replace repetitive work like data entry, document handling and reporting with AI workflows." },
      { title: "AI Solutions", body: "Chatbots, recommendations, forecasting and document processing built into your products." },
    ],
    benefits: [
      { title: "Hours saved", body: "Hand repetitive tasks to AI and free up your team." },
      { title: "Always on", body: "Answer customers and process work around the clock." },
      { title: "Your data, safely", body: "Private deployments and access controls on sensitive data." },
      { title: "Measured results", body: "Every AI feature ships with metrics to prove its value." },
    ],
    process: [
      { title: "Use-case audit", body: "Find tasks where AI saves real time or money." },
      { title: "Data check", body: "Review data quality, access and privacy." },
      { title: "Prototype", body: "Test the approach on real examples." },
      { title: "Build & integrate", body: "Connect to your tools with guardrails." },
      { title: "Monitor & improve", body: "Track accuracy and cost, and keep tuning." },
    ],
    timeline: [
      { phase: "Use-case audit", start: 0, end: 1 },
      { phase: "Data preparation", start: 1, end: 3 },
      { phase: "Prototype", start: 2, end: 5 },
      { phase: "Integration", start: 5, end: 9 },
      { phase: "Evaluation", start: 7, end: 10 },
      { phase: "Rollout", start: 10, end: 11 },
    ],
    effort: [
      { label: "Discovery", value: 10 },
      { label: "Data preparation", value: 25 },
      { label: "Model & prompts", value: 20 },
      { label: "Integration", value: 30 },
      { label: "Evaluation", value: 15 },
    ],
    tech: [
      { category: "Models", items: ["Claude", "OpenAI", "Gemini", "Llama"] },
      { category: "Frameworks", items: ["LangChain", "LlamaIndex", "MCP", "Vercel AI SDK"] },
      { category: "Data", items: ["pgvector", "Pinecone", "Elasticsearch", "PostgreSQL"] },
      { category: "Automation", items: ["n8n", "Make", "Zapier", "Python"] },
    ],
    faqs: [
      { q: "Is our data used to train public AI models?", a: "No. We use business plans and APIs where your data is not used for training, and we can deploy private models when needed." },
      { q: "What if the AI makes a mistake?", a: "We design for it: confidence checks, human approval for important actions, and full logs of what the AI did and why." },
      { q: "How do we know it's worth it?", a: "We agree success metrics up front, such as hours saved or tickets resolved, and measure them from the prototype onward." },
    ],
    industries: ["finance", "healthcare", "retail"],
  },

  "ecommerce-design": {
    tagline: "Online stores and digital experiences that look great and turn visitors into customers.",
    intro:
      "We combine strategy, design and engineering: a clear plan for your digital presence, interfaces people love to use, and stores built on Shopify, WordPress or fully custom platforms.",
    offerings: [
      { title: "Online Store Development", body: "Custom ecommerce platforms and marketplaces with payments, inventory and order management." },
      { title: "Shopify Development", body: "Custom Shopify themes, apps and integrations, plus migrations from other platforms." },
      { title: "WordPress Development", body: "Fast, secure WordPress and WooCommerce sites that your team can update easily." },
      { title: "Digital Strategy & Roadmaps", body: "Research and a step-by-step plan for your website, store and digital channels." },
      { title: "UI/UX Design", body: "User research, wireframes, prototypes and polished interfaces that are easy to use." },
    ],
    benefits: [
      { title: "More conversions", body: "Clear journeys from product page to checkout." },
      { title: "Easy to manage", body: "Update products, pages and offers without a developer." },
      { title: "Fast & SEO-friendly", body: "Quick pages that search engines rank well." },
      { title: "Connected", body: "Payments, shipping, ERP and marketing tools linked up." },
    ],
    process: [
      { title: "Research", body: "Understand your customers, competitors and goals." },
      { title: "Strategy", body: "Plan the platform, structure and customer journeys." },
      { title: "Design", body: "Wireframes, then polished, on-brand screens." },
      { title: "Build", body: "Develop, connect payments and import products." },
      { title: "Launch & optimize", body: "Go live, then test and improve conversions." },
    ],
    timeline: [
      { phase: "Research & strategy", start: 0, end: 1 },
      { phase: "UX & wireframes", start: 1, end: 2 },
      { phase: "Visual design", start: 2, end: 4 },
      { phase: "Store build", start: 3, end: 7 },
      { phase: "Products & payments", start: 5, end: 7 },
      { phase: "Launch", start: 7, end: 8 },
    ],
    effort: [
      { label: "Strategy", value: 10 },
      { label: "UX & design", value: 30 },
      { label: "Development", value: 40 },
      { label: "Content & setup", value: 10 },
      { label: "Testing & launch", value: 10 },
    ],
    tech: [
      { category: "Platforms", items: ["Shopify", "WooCommerce", "WordPress", "Medusa"] },
      { category: "Design", items: ["Figma", "Framer", "Adobe CC", "Maze"] },
      { category: "Payments", items: ["Stripe", "PayPal", "Shopify Payments", "Local gateways"] },
      { category: "Growth", items: ["Google Analytics", "Klaviyo", "Hotjar", "Meta Pixel"] },
    ],
    faqs: [
      { q: "Shopify, WordPress or custom?", a: "Shopify is the fastest way to sell. WordPress suits content-heavy sites. Custom platforms make sense for marketplaces or unusual business rules. We help you pick." },
      { q: "Can you move my store from another platform?", a: "Yes. We migrate products, customers, orders and SEO redirects so you don't lose rankings." },
      { q: "Do you design only, or build too?", a: "Both. We can design for your developers, or take it all the way to launch." },
    ],
    industries: ["retail", "real-estate-hospitality", "education"],
  },

  "cloud-devops": {
    tagline: "Release faster, stay online and keep cloud costs under control.",
    intro:
      "We move your systems to the cloud, automate how code gets to production, and run the infrastructure for you, so your team can focus on features instead of servers.",
    offerings: [
      { title: "Cloud Migration", body: "Move apps and data to AWS, Azure or Google Cloud in planned stages, with minimal downtime." },
      { title: "DevOps Services", body: "CI/CD pipelines, containers and automated testing so every release is quick and safe." },
      { title: "Managed Cloud Hosting", body: "We run, patch, back up and monitor your infrastructure around the clock." },
      { title: "IT Infrastructure Setup", body: "Networks, environments and infrastructure as code, set up properly from day one." },
    ],
    benefits: [
      { title: "Faster releases", body: "Ship many times a day instead of once a month." },
      { title: "Less downtime", body: "Monitoring, auto-scaling and tested backups." },
      { title: "Lower costs", body: "Right-sized resources and no idle servers." },
      { title: "Repeatable", body: "Everything defined as code and documented." },
    ],
    process: [
      { title: "Assess", body: "Review your current setup, costs and risks." },
      { title: "Design", body: "Plan the target architecture and migration path." },
      { title: "Automate", body: "Infrastructure as code and CI/CD pipelines." },
      { title: "Migrate", body: "Move workloads in safe, tested stages." },
      { title: "Operate", body: "Monitor, optimize and support continuously." },
    ],
    timeline: [
      { phase: "Assessment", start: 0, end: 2 },
      { phase: "Architecture", start: 1, end: 3 },
      { phase: "Infrastructure as code", start: 3, end: 6 },
      { phase: "CI/CD pipelines", start: 4, end: 7 },
      { phase: "Migration waves", start: 6, end: 11 },
      { phase: "Handover", start: 11, end: 12 },
    ],
    effort: [
      { label: "Assessment", value: 10 },
      { label: "Architecture", value: 15 },
      { label: "Automation", value: 30 },
      { label: "Migration", value: 35 },
      { label: "Handover", value: 10 },
    ],
    tech: [
      { category: "Cloud", items: ["AWS", "Azure", "Google Cloud", "DigitalOcean"] },
      { category: "Containers", items: ["Docker", "Kubernetes", "ECS", "Helm"] },
      { category: "Automation", items: ["Terraform", "GitHub Actions", "GitLab CI", "Ansible"] },
      { category: "Observability", items: ["Grafana", "Prometheus", "Datadog", "CloudWatch"] },
    ],
    faqs: [
      { q: "Will moving to the cloud cause downtime?", a: "We migrate in waves with rollback plans, and schedule any switch-over for quiet hours. Most users notice nothing." },
      { q: "Can you reduce our current cloud bill?", a: "Usually, yes. Right-sizing, reserved capacity and removing unused resources are the first things we look at." },
      { q: "Do you offer 24/7 support?", a: "Yes, as part of our managed hosting plans, with agreed response times." },
    ],
    industries: ["finance", "industrial", "startups-enterprises"],
  },

  "outsourcing-teams": {
    tagline: "Skilled people who join your team quickly and work the way you do.",
    intro:
      "Need more hands without the long hiring process? We provide developers and business-support teams that plug into your workflow, from a single engineer to a full department.",
    offerings: [
      { title: "Dedicated Developers", body: "Full-time engineers, designers and QA who work only on your product, in your tools." },
      { title: "Customer Support Desk", body: "Trained agents for chat, email and phone, with clear quality targets." },
      { title: "Digital Marketing", body: "SEO, paid ads, social media and content that bring in qualified leads." },
      { title: "Bookkeeping & Accounts", body: "Day-to-day bookkeeping, invoicing, payroll support and monthly reports." },
      { title: "Legal Back-Office Support", body: "Document preparation, contract review support and legal research assistance." },
      { title: "Tech Hiring & Recruitment", body: "We source, screen and interview candidates so you only meet the best." },
    ],
    benefits: [
      { title: "Start in days", body: "Skip months of hiring and onboarding." },
      { title: "Scale up or down", body: "Change team size as your needs change." },
      { title: "Lower cost", body: "Experienced people without the overheads." },
      { title: "Managed for you", body: "We handle HR, equipment and replacements." },
    ],
    process: [
      { title: "Requirements", body: "Define the roles, skills and working hours you need." },
      { title: "Shortlist", body: "We present pre-screened candidates." },
      { title: "Interview", body: "You meet and choose who joins." },
      { title: "Onboard", body: "Access, tools and a structured first week." },
      { title: "Manage & review", body: "Regular check-ins and performance reviews." },
    ],
    timeline: [
      { phase: "Requirements", start: 0, end: 1 },
      { phase: "Sourcing", start: 0, end: 2 },
      { phase: "Interviews", start: 1, end: 3 },
      { phase: "Onboarding", start: 3, end: 4 },
      { phase: "First review", start: 4, end: 8 },
    ],
    effort: [
      { label: "Requirements", value: 10 },
      { label: "Sourcing & screening", value: 35 },
      { label: "Interviews", value: 20 },
      { label: "Onboarding", value: 20 },
      { label: "Ongoing management", value: 15 },
    ],
    tech: [
      { category: "Collaboration", items: ["Slack", "Microsoft Teams", "Zoom", "Notion"] },
      { category: "Project tools", items: ["Jira", "Linear", "Asana", "ClickUp"] },
      { category: "Support tools", items: ["Zendesk", "Intercom", "Freshdesk", "HubSpot"] },
      { category: "Finance tools", items: ["QuickBooks", "Xero", "Zoho Books", "Excel"] },
    ],
    faqs: [
      { q: "How quickly can someone start?", a: "Often within one to two weeks, depending on the role and skills you need." },
      { q: "What if a team member isn't the right fit?", a: "We replace them at no extra cost and handle the handover." },
      { q: "Which time zone do they work in?", a: "We agree overlap hours with you, so your team can always reach them during your working day." },
    ],
    industries: ["startups-enterprises", "retail", "finance"],
  },

  "support-maintenance": {
    tagline: "Keep your software secure, fast and improving long after launch.",
    intro:
      "Software needs care to stay healthy. We monitor it, fix issues quickly, keep everything up to date and keep adding the improvements your users ask for.",
    offerings: [
      { title: "Bug fixes", body: "Issues reported, prioritized and fixed within agreed response times." },
      { title: "Security updates", body: "Framework, library and server updates applied safely and on time." },
      { title: "Performance tuning", body: "Faster pages, quicker queries and lower hosting costs." },
      { title: "New features", body: "A monthly allowance of hours for improvements and small features." },
    ],
    benefits: [
      { title: "Peace of mind", body: "Someone is always watching your system." },
      { title: "Predictable cost", body: "A fixed monthly plan instead of surprise invoices." },
      { title: "Fewer outages", body: "Problems spotted and fixed before users notice." },
      { title: "Keeps improving", body: "Regular updates keep your product current." },
    ],
    process: [
      { title: "Audit", body: "Review the code, hosting and current issues." },
      { title: "Stabilize", body: "Fix urgent bugs and security gaps first." },
      { title: "Monitor", body: "Uptime, error and performance alerts." },
      { title: "Maintain", body: "Monthly updates and fixes." },
      { title: "Improve", body: "New features from your backlog." },
    ],
    timeline: [
      { phase: "Code & hosting audit", start: 0, end: 1 },
      { phase: "Stabilization", start: 1, end: 3 },
      { phase: "Monitoring setup", start: 1, end: 2 },
      { phase: "Monthly maintenance", start: 3, end: 12 },
      { phase: "Feature work", start: 4, end: 12 },
    ],
    effort: [
      { label: "Bug fixes", value: 35 },
      { label: "Updates & security", value: 25 },
      { label: "Performance", value: 15 },
      { label: "New features", value: 25 },
    ],
    tech: [
      { category: "Monitoring", items: ["Sentry", "UptimeRobot", "New Relic", "Grafana"] },
      { category: "Support", items: ["Jira Service Management", "Zendesk", "Slack", "Email"] },
      { category: "Stacks we maintain", items: ["React", "Laravel", "WordPress", "Node.js"] },
      { category: "Hosting", items: ["AWS", "Azure", "cPanel", "Vercel"] },
    ],
    faqs: [
      { q: "Can you support software you didn't build?", a: "Yes. We start with an audit so we understand the code before we take responsibility for it." },
      { q: "How fast do you respond?", a: "Response times depend on your plan and the severity of the issue. Critical issues get the fastest response." },
    ],
    industries: ["retail", "education", "startups-enterprises"],
  },
};

export const industryDetails: Record<string, IndustryDetail> = {
  healthcare: {
    tagline: "Digital tools that give clinicians more time for patients, and patients better care.",
    intro:
      "We build secure, easy-to-use software for hospitals, clinics, pharmacies and health startups, with privacy and compliance designed in from the first day.",
    challenges: [
      { challenge: "Paperwork takes time away from patients", solution: "Digital forms, automated notes and AI document processing" },
      { challenge: "Patient data spread across systems", solution: "Integrations that bring records into one secure view" },
      { challenge: "Long waits and missed appointments", solution: "Online booking, reminders and telehealth visits" },
      { challenge: "Strict privacy rules", solution: "Encryption, access controls and audit logs by default" },
    ],
    useCases: [
      { title: "Patient portal", body: "Records, results, prescriptions and messaging in one place.", weeks: [8, 14] },
      { title: "Telehealth app", body: "Video visits, e-prescriptions and payments.", weeks: [10, 16] },
      { title: "Clinic management", body: "Scheduling, billing, staff rosters and inventory.", weeks: [12, 20] },
      { title: "AI medical scribe", body: "Turn consultations into structured notes.", weeks: [6, 10] },
      { title: "Pharmacy ordering", body: "Online orders, refills and delivery tracking.", weeks: [6, 12] },
    ],
    flow: {
      inputs: ["Patient records", "Lab & imaging systems", "Appointments"],
      core: "Secure health platform",
      outputs: ["Patient app", "Clinician dashboard", "Reports & billing"],
    },
    standards: [
      { name: "HIPAA", what: "US rules for protecting patient health information" },
      { name: "GDPR", what: "EU rules for personal data, including health data" },
      { name: "HL7 / FHIR", what: "Standards for exchanging health records between systems" },
      { name: "ISO 27001", what: "Information security management practices" },
    ],
    services: ["application-development", "ai-services", "cybersecurity", "cloud-devops"],
    faqs: [
      { q: "Can you integrate with our existing hospital system?", a: "Yes. We connect through HL7/FHIR or the system's own APIs, and can build secure bridges where no API exists." },
      { q: "Where is patient data stored?", a: "In the region and provider you choose, encrypted at rest and in transit, with access logs." },
    ],
  },

  finance: {
    tagline: "Secure, compliant software for the way people bank, pay, borrow and insure today.",
    intro:
      "Banks, fintechs, lenders and insurers trust us with systems where security and accuracy are not optional. We build fast customer experiences on top of solid, auditable foundations.",
    challenges: [
      { challenge: "Customers expect instant digital service", solution: "Mobile banking, wallets and self-service portals" },
      { challenge: "Manual checks slow down approvals", solution: "Automated KYC, credit scoring and AI document review" },
      { challenge: "Fraud and security threats", solution: "Real-time monitoring, alerts and penetration testing" },
      { challenge: "Legacy core systems", solution: "APIs and staged modernization without downtime" },
    ],
    useCases: [
      { title: "Digital wallet", body: "Payments, transfers, top-ups and statements.", weeks: [12, 20] },
      { title: "Lending platform", body: "Applications, scoring, approvals and repayments.", weeks: [14, 22] },
      { title: "Claims processing", body: "Online claims with AI document extraction.", weeks: [8, 14] },
      { title: "KYC onboarding", body: "ID checks and verification in minutes.", weeks: [6, 10] },
      { title: "Finance dashboards", body: "Live reporting for teams and regulators.", weeks: [6, 12] },
    ],
    flow: {
      inputs: ["Core banking", "Payment gateways", "Identity checks"],
      core: "Secure API layer",
      outputs: ["Mobile app", "Customer portal", "Risk & reports"],
    },
    standards: [
      { name: "PCI DSS", what: "Rules for handling card payment data" },
      { name: "SOC 2", what: "Controls for security, availability and confidentiality" },
      { name: "KYC / AML", what: "Customer identity and anti-money-laundering checks" },
      { name: "Open Banking APIs", what: "Standards for securely sharing financial data" },
    ],
    services: ["bespoke-software", "cybersecurity", "ai-services", "cloud-devops"],
    faqs: [
      { q: "Can you work within our compliance requirements?", a: "Yes. We follow your security policies, sign NDAs and support your audits with documentation and evidence." },
      { q: "Do you build payment integrations?", a: "Yes, with major payment gateways and local banks, including reconciliation and reporting." },
    ],
  },

  retail: {
    tagline: "Sell more online and in store, with systems that keep everything in sync.",
    intro:
      "From a first online store to a multi-channel operation, we help brands, shops and marketplaces give customers a smooth experience while keeping stock, orders and data under control.",
    challenges: [
      { challenge: "Visitors leave without buying", solution: "Faster pages, better UX and a simpler checkout" },
      { challenge: "Stock out of sync across channels", solution: "One inventory system linked to every channel" },
      { challenge: "Customers don't come back", solution: "Loyalty programs, personalization and email automation" },
      { challenge: "Too much manual order handling", solution: "Automated fulfilment, invoicing and returns" },
    ],
    useCases: [
      { title: "Shopify store", body: "Custom theme, apps and integrations.", weeks: [4, 8] },
      { title: "Multi-vendor marketplace", body: "Vendor onboarding, commissions and payouts.", weeks: [12, 20] },
      { title: "Loyalty app", body: "Points, rewards and personalized offers.", weeks: [8, 12] },
      { title: "Inventory & POS sync", body: "Stock, orders and sales in one place.", weeks: [6, 10] },
      { title: "AI product search", body: "Smart search and recommendations.", weeks: [4, 8] },
    ],
    flow: {
      inputs: ["Online store", "Point of sale", "Marketplaces"],
      core: "Unified commerce hub",
      outputs: ["Inventory", "Orders & shipping", "Customer insights"],
    },
    standards: [
      { name: "PCI DSS", what: "Secure handling of card payments" },
      { name: "GDPR / privacy laws", what: "Consent and protection of customer data" },
      { name: "WCAG accessibility", what: "Stores usable by people with disabilities" },
      { name: "Core Web Vitals", what: "Google's speed and experience measures" },
    ],
    services: ["ecommerce-design", "ai-services", "application-development", "outsourcing-teams"],
    faqs: [
      { q: "Can you connect our store to our warehouse or ERP?", a: "Yes. We integrate stores with ERPs, warehouses, couriers and accounting tools." },
      { q: "Do you help with marketing after launch?", a: "Yes. Our digital marketing team handles SEO, ads, email and social media." },
    ],
  },

  education: {
    tagline: "Learning platforms that keep students engaged and make teaching easier.",
    intro:
      "We build digital tools for schools, universities and training companies, from online course platforms to student portals and admin systems that save staff hours every week.",
    challenges: [
      { challenge: "Learners lose interest online", solution: "Interactive lessons, quizzes and progress tracking" },
      { challenge: "Admin work overwhelms staff", solution: "Automated enrolment, attendance and fee collection" },
      { challenge: "Many disconnected tools", solution: "One portal for students, parents and teachers" },
      { challenge: "Every learner is different", solution: "AI tutors and personalized learning paths" },
    ],
    useCases: [
      { title: "Learning platform (LMS)", body: "Courses, assessments and certificates.", weeks: [10, 16] },
      { title: "Student portal", body: "Timetables, results, fees and messages.", weeks: [8, 12] },
      { title: "AI tutor", body: "Answers questions and explains topics 24/7.", weeks: [6, 10] },
      { title: "Online course store", body: "Sell courses with payments and access control.", weeks: [4, 8] },
      { title: "School admin system", body: "Admissions, attendance and reporting.", weeks: [10, 18] },
    ],
    flow: {
      inputs: ["Courses & content", "Student records", "Payments"],
      core: "Learning platform",
      outputs: ["Student app", "Teacher tools", "Progress reports"],
    },
    standards: [
      { name: "FERPA / privacy laws", what: "Protection of student records" },
      { name: "SCORM / xAPI", what: "Standards for reusable e-learning content" },
      { name: "LTI", what: "Connecting learning tools to an LMS" },
      { name: "WCAG accessibility", what: "Learning that works for everyone" },
    ],
    services: ["application-development", "ai-services", "ecommerce-design", "support-maintenance"],
    faqs: [
      { q: "Can you add features to our existing LMS?", a: "Yes. We extend platforms like Moodle or build custom tools that plug in via LTI." },
      { q: "Does it work on low-end phones?", a: "Yes. We design light, mobile-first apps that work well on slower connections." },
    ],
  },

  industrial: {
    tagline: "Connected software for factories, warehouses, fleets and field teams.",
    intro:
      "Manufacturers, distributors, transport and energy companies use our software to see what is happening across operations in real time and to replace paper and spreadsheets with reliable systems.",
    challenges: [
      { challenge: "No live view of operations", solution: "Real-time dashboards from machines, vehicles and sensors" },
      { challenge: "Paper-based processes", solution: "Mobile apps for field, warehouse and shop-floor teams" },
      { challenge: "Unplanned downtime", solution: "Predictive maintenance using sensor data and AI" },
      { challenge: "Disconnected ERP and tools", solution: "Integrations that move data automatically" },
    ],
    useCases: [
      { title: "Fleet tracking", body: "Live location, routes and driver apps.", weeks: [8, 14] },
      { title: "Warehouse management", body: "Receiving, picking, packing and stock counts.", weeks: [10, 16] },
      { title: "Production tracking", body: "Orders, output and quality on the shop floor.", weeks: [10, 18] },
      { title: "Predictive maintenance", body: "Spot failures before they happen.", weeks: [8, 14] },
      { title: "Field service app", body: "Jobs, checklists, photos and signatures.", weeks: [6, 10] },
    ],
    flow: {
      inputs: ["Machines & sensors", "Vehicles & GPS", "ERP"],
      core: "Operations platform",
      outputs: ["Live dashboards", "Mobile apps", "Alerts & forecasts"],
    },
    standards: [
      { name: "ISO 9001", what: "Quality management processes" },
      { name: "OPC UA / MQTT", what: "Protocols for machine and sensor data" },
      { name: "GS1 barcodes", what: "Standard product and shipment labelling" },
      { name: "ISO 27001", what: "Information security management" },
    ],
    services: ["bespoke-software", "cloud-devops", "innovation-lab", "ai-services"],
    faqs: [
      { q: "Can you connect to older machines?", a: "Often, yes, using gateways or add-on sensors that send data to the cloud." },
      { q: "Does the app work without internet?", a: "Yes. Field and warehouse apps can work offline and sync when back online." },
    ],
  },

  "real-estate-hospitality": {
    tagline: "Smooth bookings and great guest experiences for property, travel and hospitality.",
    intro:
      "Property, travel, hotel and restaurant businesses use our software to take bookings, manage listings and guests, and run operations from one place.",
    challenges: [
      { challenge: "Bookings across many channels", solution: "One booking engine synced with every channel" },
      { challenge: "Manual guest and tenant communication", solution: "Automated messages, check-in and AI chat" },
      { challenge: "Listings hard to keep up to date", solution: "A central property and listings manager" },
      { challenge: "Little insight into performance", solution: "Dashboards for occupancy, revenue and reviews" },
    ],
    useCases: [
      { title: "Booking engine", body: "Real-time availability, pricing and payments.", weeks: [8, 14] },
      { title: "Property portal", body: "Listings, search, map and enquiries.", weeks: [8, 12] },
      { title: "Rental management", body: "Leases, rent collection and maintenance requests.", weeks: [10, 16] },
      { title: "Guest app", body: "Digital check-in, room service and offers.", weeks: [6, 10] },
      { title: "Restaurant ordering", body: "Online orders, tables and delivery.", weeks: [4, 8] },
    ],
    flow: {
      inputs: ["Listings & rooms", "Booking channels", "Payments"],
      core: "Booking & property hub",
      outputs: ["Guest & tenant apps", "Staff tools", "Revenue reports"],
    },
    standards: [
      { name: "PCI DSS", what: "Secure card payments for bookings" },
      { name: "GDPR / privacy laws", what: "Protection of guest and tenant data" },
      { name: "Channel manager APIs", what: "Sync with booking platforms" },
      { name: "WCAG accessibility", what: "Booking that works for everyone" },
    ],
    services: ["application-development", "ecommerce-design", "ai-services", "bespoke-software"],
    faqs: [
      { q: "Can you sync with booking platforms?", a: "Yes, through channel managers or direct APIs, so availability is always up to date." },
      { q: "Can guests pay online?", a: "Yes. We integrate secure payments, deposits and refunds." },
    ],
  },

  "startups-enterprises": {
    tagline: "From a founder's first MVP to an enterprise modernizing core systems.",
    intro:
      "Whatever your size or sector, including agencies, professional firms and nonprofits, we bring the same approach: understand the goal, ship something real quickly, then keep improving it.",
    challenges: [
      { challenge: "Need to launch fast on a tight budget", solution: "A focused MVP in weeks, built to grow" },
      { challenge: "Old systems slow the business down", solution: "Step-by-step modernization without disruption" },
      { challenge: "Not enough in-house developers", solution: "Dedicated teams that join your workflow" },
      { challenge: "Unclear where to start with AI", solution: "Readiness audits and quick, measurable pilots" },
    ],
    useCases: [
      { title: "MVP launch", body: "The smallest product that proves your idea.", weeks: [6, 12] },
      { title: "SaaS platform", body: "Subscriptions, roles, billing and analytics.", weeks: [12, 20] },
      { title: "Legacy modernization", body: "Move old systems to modern, cloud-ready tech.", weeks: [12, 24] },
      { title: "Internal tools", body: "Portals and dashboards that save staff time.", weeks: [4, 10] },
      { title: "AI pilot", body: "Test one AI use case with real data.", weeks: [4, 8] },
    ],
    flow: {
      inputs: ["Your idea or system", "Your data", "Your team"],
      core: "Programmers Fleet delivery",
      outputs: ["Live product", "Happy users", "Room to scale"],
    },
    standards: [
      { name: "SOC 2 / ISO 27001", what: "Security practices that enterprise buyers expect" },
      { name: "GDPR / privacy laws", what: "Responsible handling of personal data" },
      { name: "WCAG accessibility", what: "Products everyone can use" },
      { name: "Clean code & docs", what: "Code you can hand to any future team" },
    ],
    services: ["bespoke-software", "innovation-lab", "outsourcing-teams", "ai-services"],
    faqs: [
      { q: "We're a small startup. Can we afford you?", a: "We scope MVPs to fit early budgets and focus only on what you need to launch and learn." },
      { q: "We're a large company. Can you handle enterprise requirements?", a: "Yes. We work within your security, procurement and compliance processes." },
    ],
  },
};
