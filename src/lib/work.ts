// Detail pages for the "Projects & products" cards (/work/[id]).
// Everything here comes from the live sites or the project READMEs: no invented results or numbers.
import { products, projects, type WorkItem } from "@/lib/site";

export type WorkDetail = {
  overview: string[]; // one paragraph per entry
  facts: { label: string; value: string }[]; // shown in the "At a glance" box
  features: { title: string; body: string }[];
  flow?: { title: string; intro?: string; steps: { title: string; body: string }[] }; // how it works / architecture
};

export const workDetails: Record<string, WorkDetail> = {
  truesofts: {
    overview: [
      "TrueSofts is a digital transformation company that builds web, mobile, SaaS, AI and blockchain products for businesses. We built its marketing website, which presents the company's services and the brands it works with, and turns visitors into enquiries.",
      "The site leads with the company's two strongest areas, AI and blockchain, and makes it easy to request a proposal from any page.",
    ],
    facts: [
      { label: "Type", value: "Company website" },
      { label: "Industry", value: "IT services & software development" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Service showcase", body: "Sections for AI solutions, blockchain, crypto exchange, Web3 and mobile app development." },
      { title: "Trusted-by strip", body: "A scrolling row of client brand logos that builds credibility straight after the hero." },
      { title: "Proposal requests", body: "A \"Request a Proposal\" call to action in the header and a \"Connect with Experts\" button in the hero." },
      { title: "Capabilities section", body: "A section showing the platforms and tools the company works with." },
      { title: "Fast on mobile", body: "Images are optimised automatically, so pages load quickly on phones." },
    ],
  },
  "ship-sense": {
    overview: [
      "Supply Chain AI predicts whether an order will be delivered late, before it ships. A user enters the order and shipping details, and a machine learning model returns a prediction with a confidence score.",
      "An AI assistant sits on every page, so users can ask questions about delays, orders and supply chain insights in plain language.",
    ],
    facts: [
      { label: "Type", value: "AI web app" },
      { label: "Industry", value: "Logistics & supply chain" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Late delivery prediction", body: "Uses scheduled vs. actual shipping days, discount rate, profit ratio, order quantity and more to forecast delays." },
      { title: "Confidence score", body: "Every prediction comes with a confidence level, so teams know how much to trust it." },
      { title: "AI assistant", body: "A chat assistant answers questions such as \"Will an order with 5 days shipping and $1000 sales be delayed?\"" },
      { title: "Dashboard", body: "A dashboard view alongside Features, Pricing and About pages." },
      { title: "API access", body: "API documentation for teams that want to call predictions from their own systems." },
    ],
    flow: {
      title: "How a prediction works",
      steps: [
        { title: "Enter order details", body: "Shipping days, discount, profit ratio, quantity and other order fields." },
        { title: "ML model scores it", body: "The real-time AI pipeline estimates the chance of a late delivery." },
        { title: "Result + confidence", body: "The app shows late or on time, with a confidence score." },
        { title: "Ask the assistant", body: "Follow-up questions go to the AI chat assistant." },
      ],
    },
  },
  fleetxchange: {
    overview: [
      "FleetXchange is a freight platform in Botswana that connects shippers with verified transporters for local and cross-border loads. It offers two ways to move cargo: Lite Haul, a self-service app, and Heavy Haul, a service managed by the FleetXchange team.",
      "We built the website and the mobile apps for iOS and Android, covering everything from posting a load to live tracking, payment and proof of delivery.",
    ],
    facts: [
      { label: "Type", value: "Platform + mobile apps" },
      { label: "Industry", value: "Transport & logistics" },
      { label: "Region", value: "Botswana & Southern Africa" },
      { label: "Platforms", value: "Web, iOS, Android" },
    ],
    features: [
      { title: "Lite Haul in the app", body: "Post a load, get bids from nearby verified transporters, choose one, track the trip and pay by card or cash on delivery." },
      { title: "Heavy Haul, managed", body: "The team sources and vets transporters, coordinates border and customs steps, and sends one invoice after proof of delivery." },
      { title: "Transporter verification", body: "Company, vehicle and driver documents are checked before a transporter can take a load." },
      { title: "Live GPS tracking", body: "Status updates at every stage of the trip." },
      { title: "Wallet & payouts", body: "Transporter earnings go to a wallet when a trip completes, with weekly withdrawals." },
      { title: "Documents in one place", body: "Documents, statuses, proof of delivery and invoices stay linked to each load. Optional goods-in-transit cover can be added." },
    ],
    flow: {
      title: "How a Lite Haul load moves",
      steps: [
        { title: "Post a load", body: "The shipper adds pickup, drop-off and cargo details in the app." },
        { title: "Get bids", body: "Nearby verified transporters bid on the load." },
        { title: "Choose & track", body: "The shipper picks a transporter and follows the trip live." },
        { title: "Pay & close", body: "Card or cash on delivery; earnings land in the transporter's wallet." },
      ],
    },
  },
  babahub: {
    overview: [
      "BabaHub is a South African online marketplace for everyday essentials and tech, with about two dozen departments from fashion and electronics to groceries and sports.",
      "We built the web store and the iOS and Android apps. The apps get their own perks, like app-only flash deals and free delivery on app orders, to move shoppers onto mobile.",
      "We also built BabaHub Seller Central, the portal where sellers on the marketplace manage their side of the business.",
    ],
    facts: [
      { label: "Type", value: "Marketplace + mobile apps" },
      { label: "Industry", value: "Ecommerce" },
      { label: "Region", value: "South Africa" },
      { label: "Platforms", value: "Web, iOS, Android" },
      { label: "Seller portal", value: "Seller Central" },
    ],
    features: [
      { title: "Seller Central", body: "A dedicated portal where marketplace sellers manage their side of the business." },
      { title: "Department browsing", body: "Shop by department across fashion, electronics, home and living, groceries, health, sports and more." },
      { title: "App-only deals", body: "Flash deals and free delivery on app orders, promoted on the web store." },
      { title: "Secure checkout", body: "PayFast with Visa, Mastercard, Instant EFT, Apple Pay, Google Pay, SnapScan and Zapper." },
      { title: "Cart, wishlist & tracking", body: "Wishlist, sale and new-arrival sections, plus order tracking." },
      { title: "Delivery & returns", body: "Free delivery over R 500 and 30-day hassle-free returns." },
      { title: "WhatsApp support", body: "Customers can reach support straight from WhatsApp." },
    ],
  },
  aima: {
    overview: [
      "AIMA sells LED lighting, aluminium profiles, promotional displays, printing machines, inks, sheets and printable media to businesses in Pakistan. We built its online store.",
      "The catalogue is large and technical, so the store is organised around clear categories and a prominent search bar, with support always one tap away.",
    ],
    facts: [
      { label: "Type", value: "Online store" },
      { label: "Industry", value: "Printing, signage & display" },
      { label: "Region", value: "Pakistan" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Category navigation", body: "Lighting & Electrical, Aluminium, Promotional Display, Machines, Glue, Inks, Sheets, Printable Media and Steel." },
      { title: "Product search", body: "A large search bar for products and brands in the header." },
      { title: "Customer accounts", body: "Account, wishlist and profile pages." },
      { title: "Orders & returns", body: "Order tracking and returns pages linked from the top bar." },
      { title: "Trolley", body: "A shopping cart (\"Trolley\") for building multi-item orders." },
      { title: "Support", body: "A call-for-support number in the header, plus email and social links." },
    ],
  },
  "field-book": {
    overview: [
      "Cadastral Field Book is a training simulator for cadastral (land boundary) surveying. It lets trainees record survey measurements using RTK GPS and double-polar methods, without being in the field.",
      "Users sign in to view and manage their survey jobs. The app is clearly marked as a training tool, not for production surveys.",
    ],
    facts: [
      { label: "Type", value: "Web app" },
      { label: "Industry", value: "Civil engineering & land surveying" },
      { label: "Use", value: "Training" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "RTK GPS surveys", body: "Practice recording measurements with real-time kinematic GPS." },
      { title: "Double-polar surveys", body: "Practice the double-polar method used in cadastral work." },
      { title: "Survey jobs", body: "Each user can view and manage their own survey jobs." },
      { title: "Accounts", body: "Sign-up, sign-in and password reset." },
    ],
  },
  petwealth: {
    overview: [
      "Petwealth sells at-home health test kits for dogs and cats. Owners collect a stool, mouth or airway sample at home, send it to the lab, and get vet-reviewed results online.",
      "We built the online store, which explains the science simply and helps owners pick the right kit for their pet.",
    ],
    facts: [
      { label: "Type", value: "Online store" },
      { label: "Industry", value: "Pet health & diagnostics" },
      { label: "Region", value: "United States" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Kits for cats and dogs", body: "Gut, oral and respiratory kits, plus Complete Health Kits, with filters for cats and dogs." },
      { title: "Clear kit cards", body: "Each kit shows how many targets it screens, results time, sample type and return shipping." },
      { title: "Gifting", body: "A \"Gift a Health Kit\" flow next to \"Test Your Pet Now\"." },
      { title: "Trust signals", body: "24–48 hour results, PCR gold standard, vet reviewed and up to 43 targets, shown under the hero." },
      { title: "Offers & referrals", body: "Holiday offers and a refer-a-friend programme." },
      { title: "Results dashboard", body: "Customers log in to activate kits and see results in the web app." },
    ],
  },
  legend: {
    overview: [
      "Legend Tailor is a bespoke tailor in South Africa, making custom suits and premium menswear and womenswear. We built its website and online shop.",
      "The site explains the made-to-measure process in three simple steps and lets customers book an appointment at any of the five stores.",
    ],
    facts: [
      { label: "Type", value: "Website + online shop" },
      { label: "Industry", value: "Fashion & tailoring" },
      { label: "Region", value: "South Africa" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Three-step process", body: "Select your fabric, create your size (no tape measure needed) and get it delivered." },
      { title: "Services", body: "Tailor-made, hand-made and ready-made suits, shirts, ties, wedding wear, safari suits, uniforms, gowns and long coats." },
      { title: "Online shop", body: "An online shop with cart and customer accounts." },
      { title: "Fabric catalogue", body: "A fabric section for choosing wools, silks and linens." },
      { title: "Appointments & stores", body: "Appointment booking and five store locations across Johannesburg malls." },
      { title: "Happy Customers", body: "A gallery of customers in their finished suits, plus WhatsApp contact." },
    ],
  },
  "legend-erp": {
    overview: [
      "Legend Tailor ERP is a desktop app that runs each Legend Tailor branch: customers, made-to-measure bookings, manufacturing, delivery, expenses and reports.",
      "It is offline-first. Each branch installs the app and keeps its own local database, so nothing goes over the network and the shop keeps working without internet.",
    ],
    facts: [
      { label: "Type", value: "Desktop ERP" },
      { label: "Client", value: "Legend Tailor" },
      { label: "Platform", value: "Desktop (Windows & macOS)" },
      { label: "Works offline", value: "Yes, data stays in each branch" },
    ],
    features: [
      { title: "Bookings to delivery", body: "New booking with measurements and advance payment, sent to the manufacturer, marked complete, then delivered with the balance collected." },
      { title: "Manufacturing costs", body: "The manufacturer enters fabric, lining, labour and other costs, and the total adds up automatically." },
      { title: "Profit reports", body: "Profit is worked out only in reports: selling price minus manufacturing or purchase cost, then minus expenses for net profit." },
      { title: "Dashboard", body: "Today's sales and expenses, pending bookings, items in manufacturing, ready deliveries and low stock." },
      { title: "Customers & expenses", body: "Customer records with search and outstanding balance, plus expense logging by category." },
      { title: "Roles, audit & printing", body: "Super Admin and Branch Manager logins, an activity log for every change, and A4 or thermal printing." },
    ],
    flow: {
      title: "From booking to delivery",
      intro: "Every made-to-measure order follows the same tracked path, so the branch always knows what is where and what is owed.",
      steps: [
        { title: "Book", body: "Take measurements, the advance payment and the expected delivery date." },
        { title: "Manufacture", body: "Send the order to the manufacturer, who records fabric, lining and labour costs." },
        { title: "Ready", body: "Mark manufacturing complete and the order is ready for delivery." },
        { title: "Deliver", body: "Collect the balance, record the signature, and the sale flows into reports." },
      ],
    },
  },
  wahat: {
    overview: [
      "Wahat Al Hijaz Marble & Granite imports, exports and fabricates premium marble, granite and natural stone. Founded in 2017 with a fabrication unit in Sharjah, UAE, it has grown to a fully mechanised factory in Amghara, Kuwait. We built its website.",
      "The site presents six stone collections, recent projects and the company's government certificates, and sends visitors straight to WhatsApp or an order request, backed by delivery in 24 to 48 hours.",
    ],
    facts: [
      { label: "Type", value: "Company website" },
      { label: "Industry", value: "Marble, granite & natural stone" },
      { label: "Region", value: "Sharjah, UAE and Kuwait" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Stone collection", body: "Pages for marble, granite, travertine, ceramic, quartz and mosaic, each with its own look and uses." },
      { title: "Recent projects", body: "A projects slider with villas, a corporate lobby, a heritage mansion, a modern kitchen and more." },
      { title: "Trust and certificates", body: "The company story, its CEO and founder, and its Industrial Register Certificate and company documents." },
      { title: "Language switcher", body: "A language menu in the header for visitors across the region." },
      { title: "WhatsApp and orders", body: "WhatsApp buttons, \"Get Started\" and \"Order Now\" calls to action on every page." },
      { title: "Blog and contact", body: "A blog, the Sharjah address, phone, email, business hours and social links." },
    ],
  },
  marblepk: {
    overview: [
      "Marble Pk, \"The House of Stone-tists\", is a natural marble and interior design company in Pakistan, working in Lahore, Islamabad and Karachi. We built its website and online shop, which shows the full range of marble work and turns visitors into enquiries.",
      "Customers can browse well over a thousand designs by category, from stairs and fireplaces to mosaic art and bathroom vanities, read design articles, and order or ask for a quote.",
    ],
    facts: [
      { label: "Type", value: "Ecommerce website" },
      { label: "Industry", value: "Marble, stone & interiors" },
      { label: "Region", value: "Lahore, Islamabad & Karachi, Pakistan" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Product catalogue", body: "Eight categories: stairs and steps, wall claddings, materials and colours, mosaic art, floors, fireplaces, CNC and handicrafts, and vanity tops and sinks." },
      { title: "Online shop", body: "Product pages with ratings, sale prices in rupees and add to cart." },
      { title: "Product search", body: "A search bar in the header to find any design quickly." },
      { title: "Design articles", body: "A blog on marble trends and ideas, such as staircase designs, floor patterns and fireplaces." },
      { title: "Projects showcase", body: "A projects section with the company's finished work." },
      { title: "Quick contact", body: "Phone number, WhatsApp, Facebook and YouTube links on every page." },
    ],
  },
  kingsmen: {
    overview: [
      "Kingsmen Tailor is a growing bespoke tailor in Johannesburg, South Africa. We built its website, which shows the brand's work and makes it easy to book a fitting.",
      "Visitors can learn how the process works, browse fabrics and suits the team has made, and find the nearest of three stores.",
    ],
    facts: [
      { label: "Type", value: "Company website" },
      { label: "Industry", value: "Fashion & tailoring" },
      { label: "Region", value: "Johannesburg, South Africa" },
      { label: "Platform", value: "Web" },
    ],
    features: [
      { title: "Process pages", body: "How it works, tailored suits, shirts, ties, imported shoes, wedding and formal, and party wear." },
      { title: "Online atelier", body: "An online atelier section for exploring the brand's bespoke offering." },
      { title: "Appointment booking", body: "\"Book an Appointment\" and \"Book now\" calls to action across the site." },
      { title: "Information hub", body: "FAQs, why choose us, suits we've created, a blog, a maintenance plan and fabrics." },
      { title: "Heritage", body: "The brand story and about us pages." },
      { title: "Stores & contact", body: "The Glen, Benmore Centre Sandton and Spring Mall, with phone, WhatsApp and email." },
    ],
  },
  "ted-studio": {
    overview: [
      "Ted Studio is our AI photo and video editor that runs in the browser. You point at something, say what you want, and it's handled: erase objects, edit by text prompt, remove backgrounds, trim and join clips, or turn a photo into a video.",
      "The heavy processing happens on the server, so it works on any computer without installing anything.",
    ],
    facts: [
      { label: "Type", value: "Product · SaaS" },
      { label: "Category", value: "Creative tools" },
      { label: "Platform", value: "Web" },
      { label: "Output", value: "Images and 1080p video" },
    ],
    features: [
      { title: "Erase objects", body: "Remove anything from a photo with a click." },
      { title: "Edit by prompt", body: "Select an area and describe the change in words (inpainting)." },
      { title: "Remove backgrounds", body: "Cut out the subject in one step." },
      { title: "Video editing", body: "Trim and join clips, and add a soundtrack." },
      { title: "Photo to video", body: "Turn still images into short videos." },
      { title: "Your own storage", body: "Files are kept in your own cloud storage." },
    ],
    flow: {
      title: "Point, say, done",
      steps: [
        { title: "Upload", body: "Open a photo or video in the browser." },
        { title: "Point at it", body: "Select the object or area you want to change." },
        { title: "Say the word", body: "Erase it, describe a change, or remove the background." },
        { title: "Download", body: "Export the finished image or video." },
      ],
    },
  },
  "visitor-ms": {
    overview: [
      "VisitorMS is our visitor management system, offered under the Tigerly Communications brand to organisations in Botswana and beyond. It records who comes in and out, verifies IDs and produces reports.",
      "It is multi-tenant, so one platform serves many organisations and sites, each with its own guards, administrators and data.",
    ],
    facts: [
      { label: "Type", value: "Product · Multi-tenant SaaS" },
      { label: "Category", value: "Security & access control" },
      { label: "Region", value: "Botswana" },
      { label: "Platform", value: "Web, mobile-friendly" },
    ],
    features: [
      { title: "Real-time check-in/out", body: "Guards log visitors in and out, and admins see who is on site right now." },
      { title: "ID & photo capture", body: "Capture the visitor's ID and photo with a phone camera." },
      { title: "Auto-populate", body: "Returning visitors' details fill in automatically from previous visits." },
      { title: "Role-based access", body: "Separate guard, administrator and super admin roles." },
      { title: "Cross-site blacklist", body: "Block a visitor once and every site in the organisation knows." },
      { title: "Analytics & reports", body: "A dashboard and downloadable reports. A mining access application is also available." },
    ],
  },
  proteus: {
    overview: [
      "PROTEUS is our desktop face-swap app for Apple Silicon Macs. It takes a live webcam feed, including a phone used as a webcam, swaps in a chosen face in real time, and outputs the result as a virtual camera for Zoom, Google Meet, Telegram and similar apps.",
      "It is made for consensual use: fun filters, costume-style calls with people who know a swap is being used, and content creation. It is not for impersonating anyone.",
    ],
    facts: [
      { label: "Type", value: "Product · Desktop app" },
      { label: "Category", value: "Computer vision" },
      { label: "Platform", value: "macOS (Apple Silicon)" },
      { label: "Works with", value: "Zoom, Meet, Telegram, WhatsApp" },
    ],
    features: [
      { title: "Live face swap", body: "Swaps the largest face, or every face, in the webcam feed in real time." },
      { title: "Phone as webcam", body: "Works with Iriun and DroidCam, with a camera picker that finds the right device." },
      { title: "Virtual camera output", body: "Shows up as a camera in call apps, with an extra stream option for apps that need it." },
      { title: "Apple Silicon acceleration", body: "Uses the Mac's built-in AI acceleration for speed, and falls back automatically." },
      { title: "Desktop GUI", body: "Live preview, source photo check, controls, FPS and a status log." },
      { title: "Clear error help", body: "When a camera or model is missing, the app explains exactly how to fix it." },
    ],
    flow: {
      title: "How it works",
      steps: [
        { title: "Camera in", body: "Your webcam or a phone used as a webcam." },
        { title: "Detect faces", body: "The app finds faces, checking every few frames to save power." },
        { title: "Swap", body: "The chosen face is swapped in on every frame, in real time." },
        { title: "Virtual camera out", body: "The result appears as a camera you pick in your call app." },
      ],
    },
  },
  vertumnus: {
    overview: [
      "Vertumnus is our real-time desktop voice changer. It takes your microphone, converts your voice with an AI model, and sends it to a virtual microphone that Discord, Zoom, WhatsApp Desktop, OBS or games can use.",
      "It supports two modes: a trained voice model you own or have a licence for, and an instant mode that learns a voice from a few short clips with no training at all.",
    ],
    facts: [
      { label: "Type", value: "Product · Desktop app" },
      { label: "Category", value: "AI voice" },
      { label: "Platforms", value: "Windows, macOS" },
      { label: "Measured latency", value: "0.8–1.1 s on an RTX 5060 Ti" },
    ],
    features: [
      { title: "Two voice modes", body: "Use a trained voice model, or an instant voice from 1–30 second reference clips." },
      { title: "Works in any app", body: "Appears as a microphone that any app on Windows or macOS can pick up." },
      { title: "GPU aware", body: "Detects NVIDIA and AMD Radeon GPUs and installs the right setup, with CPU as a fallback." },
      { title: "One-command setup", body: "A Windows setup script installs what's missing and can be re-run safely." },
      { title: "Effects & monitor", body: "Audio effects, plus a monitor toggle to hear yourself without changing what others hear." },
      { title: "Helpful errors", body: "Missing models, devices or GPU problems show a banner with the next step to take." },
    ],
    flow: {
      title: "How it works",
      steps: [
        { title: "Mic in", body: "Speak into your normal microphone." },
        { title: "AI conversion", body: "AI converts each moment of audio into the new voice, plus effects." },
        { title: "Virtual mic out", body: "The converted voice goes to a virtual microphone." },
        { title: "Use it anywhere", body: "Pick that microphone in Discord, Zoom, OBS or your game." },
      ],
    },
  },
  geoaxis: {
    overview: [
      "GeoAxis is our land surveying and cadastral management platform for professional surveyors in Botswana. It digitises the whole survey workflow, from raw field observations to legally compliant survey diagrams ready for government submission.",
      "Projects are saved to the cloud with a local autosave fallback, and every diagram and plan prints at true scale on A4 to A1 paper.",
    ],
    facts: [
      { label: "Type", value: "Product · Web platform" },
      { label: "Category", value: "Land surveying & GIS" },
      { label: "Region", value: "Botswana" },
      { label: "Coordinate systems", value: "Lo 25°, Lo 27°, Lo 29°, WGS84" },
    ],
    features: [
      { title: "Data import", body: "CSV, TXT, Excel, DXF and Shapefile, with auto-detection of coordinate columns, beacon types and reference marks." },
      { title: "COGO & traverse adjustment", body: "Coordinate geometry, Bowditch and least-squares adjustment, misclosure and residual analysis." },
      { title: "Survey diagrams", body: "Surveyed, Framed, Compiled, Borehole and Tribal Lease diagrams matching Botswana DSM standards." },
      { title: "Plans & records", body: "Working plans, general plans for subdivisions, sectional title plans and survey records, with PDF export." },
      { title: "GIS map", body: "Interactive map with satellite imagery, survey overlay, grid, terrain height, drawing tools and KMZ/DXF export." },
      { title: "Reference marks", body: "4,035 national reference marks and trig stations, with GPS-based nearest search." },
      { title: "Collaboration", body: "Multi-user check-in with secure sign-in, plus undo and restore for the whole project." },
      { title: "Ted AI", body: "An AI module that helps validate survey data, plus automated reports." },
    ],
    flow: {
      title: "From field to submission",
      steps: [
        { title: "Import", body: "Bring in field observations from the instrument or spreadsheet." },
        { title: "Compute", body: "Run COGO, adjust the traverse and check misclosure." },
        { title: "Draw", body: "Generate DSM-standard diagrams and plans automatically." },
        { title: "Export", body: "Print at true scale, or export PDF, DXF, KMZ or Shapefile." },
      ],
    },
  },
};

export type WorkEntry = WorkItem & { kind: "Project" | "Product"; detail: WorkDetail };

/** Every card that has a detail page, projects first. */
export const workEntries: WorkEntry[] = [
  ...projects.map((w) => ({ ...w, kind: "Project" as const })),
  ...products.map((w) => ({ ...w, kind: "Product" as const })),
]
  .filter((w) => workDetails[w.id])
  .map((w) => ({ ...w, detail: workDetails[w.id] }));
