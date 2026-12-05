// nexora.config.js (v2, monochrome direction)
// Unconfirmed facts are null or TODO_CONFIRM. The UI shows them as "to be confirmed" and never as real claims.
export const TODO = "TODO_CONFIRM";

export const brand = {
  name: "NEXORA", fullName: "Nexora Designs",
  statement: "We shape ideas into digital experiences.",
  headline: "Digital experiences, designed to move you forward.",
  support: "We combine creative direction, thoughtful design and exceptional development to build digital experiences that help businesses stand out and grow.",
  descriptor: "Independent digital design & development studio",
  discipline: "Design, development, technology",
};
export const colors = {
  bg: "#171717", bg2: "#242424", light: "#EAEAEA", white: "#FFFFFF",
  grey: "#A5A5A5", muted: "#777777", border: "rgba(255,255,255,0.35)", borderDark: "rgba(0,0,0,0.12)",
};
export const contact = {
  whatsappNumber: null,   // digits only, international, e.g. "2567XXXXXXXX"
  email: null,
  location: "Kampala, Uganda",   // confirm before launch
  social: { instagram: null, linkedin: null, github: null, x: null },
  endpoint: null,          // e.g. "/api/enquiry". While null the form NEVER claims to have sent anything.
};

export const nav = [["Home","#home"],["About","#about"],["Work","#work"],["Services","#services"],["Team","#team"],["Contact","#contact"]];
export const navCta = "Let's create";

export const services = [
  { id:"web", name:"Website Design & Development", status:"offered",
    short:"Considered, fast websites built around your business.",
    detail:"Strategy, interface design and development for business websites, landing pages and portfolios, built to load quickly and work on every screen.",
    deliverables:["Site structure and page design","Responsive build","SEO foundations","Launch and handover"],
    clients:["Restaurants and hospitality","Professional firms","Startups"] },
  { id:"ecom", name:"E-commerce Development", status:"verify",
    short:"Online stores and product catalogues.",
    detail:"Catalogue structure, product pages and shopping flows. Payment and platform choices are agreed per project.",
    deliverables:[TODO], clients:["Retail","Makers and small brands"] },
  { id:"apps", name:"Web Applications", status:"verify",
    short:"Dashboards, portals and business tools.",
    detail:"Custom web applications scoped around a specific business process.",
    deliverables:[TODO], clients:["Established companies","Organisations"] },
  { id:"uiux", name:"UI/UX Design", status:"offered",
    short:"Interfaces people understand at a glance.",
    detail:"User journeys, wireframes and visual interface design, delivered as a clear system your team can build on.",
    deliverables:["User flows","Wireframes","Interface design","Design tokens"], clients:["Startups","Product teams"] },
  { id:"auto", name:"Business Automation", status:"verify",
    short:"Fewer repetitive tasks across your workflow.",
    detail:"Connecting the tools a business already uses so routine work runs itself.",
    deliverables:[TODO], clients:["Small and medium businesses"] },
  { id:"ai", name:"AI-Powered Solutions", status:"verify",
    short:"Practical AI where it genuinely helps.",
    detail:"Scoped AI integrations, offered only after we confirm they fit your problem.",
    deliverables:[TODO], clients:["Organisations seeking digital transformation"] },
  { id:"care", name:"Website Maintenance & Support", status:"offered",
    short:"Updates, fixes and performance care.",
    detail:"Ongoing updates, technical support and performance improvements after launch.",
    deliverables:["Content updates","Fixes","Performance checks"], clients:["Any live website"] },
  { id:"strategy", name:"Digital Strategy", status:"offered",
    short:"A clear plan before any design begins.",
    detail:"Goals, audience, content and scope defined up front, so the build stays focused.",
    deliverables:["Project scope","Content plan","Site map"], clients:["Businesses planning a first or redesigned site"] },
];

// kind: "client" | "concept" | "unverified" (status of the five real projects is not yet confirmed)
const slot = (what) => ({ need: what });
const known = (slug, title, industry, type, tags) => ({
  slug, title, industry, type, tags, kind: "unverified", url: null, images: [],
  overview: TODO, objective: TODO, direction: TODO, approach: TODO, features: [], tech: [], outcome: null,
});
const concept = (slug, title, industry, type, tags, overview, objective, direction, approach, features) => ({
  slug, title, industry, type, tags, kind: "concept", url: null, images: [], overview, objective, direction, approach, features, tech: [], outcome: null,
});

export const projects = [
  known("highway-bar-grill","Highway Bar, Grill and Restaurant","Hospitality","Restaurant website",["websites","hospitality"]),
  known("sta-drip","STA Drip Restaurant & Cafe","Hospitality","Restaurant and cafe website",["websites","hospitality"]),
  known("florida-hotel","Florida Hotel","Hospitality","Hotel website",["websites","hospitality"]),
  known("magenzi-adam","Magenzi Adam, Lawyer Portfolio","Professional Services","Portfolio website",["websites","professional"]),
  known("mr-kamulegeya","Mr. Kamulegeya, Mathematics Author","Education","Author website",["websites"]),
  concept("kivu-roast","Kivu Roast","Hospitality","Cafe and roastery site",["websites","hospitality"],
    "A concept site for a fictional specialty coffee roaster.","Make a small roaster feel established and let visitors find a menu in seconds.",
    "Warm photography treated in grayscale, tight type, a menu that reads like a label.","Menu-first navigation, one-tap directions, WhatsApp ordering enquiry.",["Menu with filters","Opening hours","Map and directions","WhatsApp enquiry"]),
  concept("alder-pine","Alder & Pine Stays","Hospitality","Boutique lodge site",["websites","hospitality"],
    "A concept booking-enquiry site for a fictional boutique lodge.","Sell a feeling of place before showing a price.",
    "Full-bleed landscape imagery, long captions, calm pacing.","Room gallery, seasonal notes, enquiry form with date range.",["Room galleries","Date-range enquiry","Local guide page"]),
  concept("ledgerline","Ledgerline","Professional Services","Accounting practice site",["websites","professional"],
    "A concept site for a fictional small accounting practice.","Make a dry service easy to understand and easy to book.",
    "Restrained typography, generous space, plain language.","Service pages with fixed structure, consultation request, clear fee explainer.",["Service pages","Consultation request","FAQ"]),
  concept("orchard-row","Orchard Row","E-commerce","Grocery catalogue store",["ecommerce","websites"],
    "A concept online catalogue for a fictional fresh-produce seller.","Browse 200 items without feeling lost.",
    "Product photography on pale grey, dense but legible grid.","Category filters, quick-view, order-by-WhatsApp basket summary.",["Category filters","Quick view","Basket summary"]),
  concept("northbound","Northbound Safaris","Tourism","Tour operator site",["websites"],
    "A concept itinerary site for a fictional tour operator.","Turn an itinerary into something people want to forward.",
    "Large cinematic frames, day-by-day layout, sparse labels.","Itinerary pages, custom trip request, shareable links.",["Itinerary pages","Trip request","Gallery"]),
  concept("studio-mabira","Studio Mabira","Professional Services","Architecture studio portfolio",["websites","professional"],
    "A concept portfolio for a fictional architecture studio.","Let the drawings and buildings carry the page.",
    "Black and white imagery, thin rules, oversized project names.","Full-width project presentations, plan-and-photo pairs, enquiry.",["Project index","Plan viewer","Enquiry"]),
  concept("clear-dental","Clear Dental","Healthcare","Clinic booking site",["websites"],
    "A concept appointment-request site for a fictional dental clinic.","Reduce phone calls to book a visit.",
    "Soft grayscale, large tap targets, plain explanations.","Treatment pages, appointment request, opening hours always visible.",["Treatment pages","Appointment request","Hours"]),
  concept("tala-atelier","Tala Atelier","E-commerce","Fashion label store",["ecommerce","websites"],
    "A concept lookbook-led store for a fictional fashion label.","Make the lookbook the shop.",
    "Editorial layouts, cropped imagery, minimal chrome.","Shoppable lookbook, size guide, order enquiry.",["Lookbook","Size guide","Order enquiry"]),
  concept("meridian-academy","Meridian Academy","Education","School website",["websites"],
    "A concept site for a fictional secondary school.","Help parents find admissions and term dates fast.",
    "Clear hierarchy, quiet colour-free palette, strong calendar.","Admissions guide, term calendar, news, contact routes.",["Admissions guide","Term calendar","News"]),
  concept("fieldnote","Fieldnote","NGO","Non-profit campaign site",["websites"],
    "A concept campaign site for a fictional community non-profit.","Explain the work and make supporting it obvious.",
    "Documentary imagery, large quotes, one persistent action.","Story pages, programme overview, donation enquiry (no payments).",["Story pages","Programme overview","Support enquiry"]),
  concept("signal-desk","Signal Desk","Digital Products","Dashboard concept",["concept"],
    "A concept customer-support dashboard UI for a fictional product.","Show a busy queue without noise.",
    "Dark interface, high contrast, quiet states.","Interface design only: queue, ticket view, empty and error states.",["Queue view","Ticket view","Empty and error states"]),
];
export const filters = [["all","All"],["websites","Websites"],["hospitality","Hospitality"],["professional","Professional Services"],["ecommerce","E-commerce"],["concept","Concept Projects"]];

export const process = [
  ["Discovery","Understand the business, audience, goals and requirements."],
  ["Strategy","Establish the direction, structure and project scope."],
  ["Design","Create the visual identity and user experience."],
  ["Development","Build and integrate the required functionality."],
  ["Testing","Test responsiveness, accessibility, performance and functionality."],
  ["Launch","Deploy, hand over and provide agreed support."],
];
export const why = [
  ["Thoughtful design","Every layout decision has a reason you can ask about."],
  ["Business-focused development","Built around what the site must do for you."],
  ["Responsive communication","You know where the project stands."],
  ["Performance and usability","Fast on mobile networks, clear on every screen."],
  ["Transparent scope","What is included and excluded is written down."],
  ["Ongoing support","Help is available after launch, as agreed."],
];

// Testimonials: verified:false => rendered with a visible "Sample placeholder" label.
export const testimonials = [
  { name:"Client name", role:"Role", business:"Business", project:"Project", quote:"Replace with genuine client feedback.", portrait:null, verified:false },
];
// Team: name null => shown as "Team member to be added".
export const team = [
  { name:null, role:"Founder", bio:null, focus:null, portrait:null, link:null },
];

export const pricing = [
  ["Landing Pages","For a focused single-page presence."],
  ["Business Websites","For a complete multi-page presence."],
  ["Premium Business Websites","Custom design and advanced functionality."],
  ["E-commerce Websites","For online catalogues and stores."],
  ["Custom Web Applications","Scoped individually."],
].map(([name, audience]) => ({ name, audience, price: null, delivery: null, includes: [TODO] }));
export const pricingNote = "Prices in UGX. Final quotations depend on scope, content, functionality and integrations.";

export const faq = [
  ["How much does a website cost?","It depends on scope, content and functionality. See the packages, then request a quotation for exact figures."],
  ["How long does development take?",null],
  ["Do you provide hosting?",null],
  ["Can I use my own domain?",null],
  ["Will the website work on mobile?","Yes. Every site is designed mobile-first and tested on small screens."],
  ["Can I update my website?",null],
  ["Do you provide maintenance?","Maintenance and support are available as a service; see Website Maintenance & Support."],
  ["Can you redesign an existing website?","Yes. We start by reviewing what exists and keeping what works."],
  ["How do payments and project milestones work?",null],
];
export const seo = { siteUrl: null, title: "NEXORA | Independent digital design studio", description: "Nexora Designs creates distinctive websites and digital experiences for businesses.", ogImage: "/og-image.jpg" };

export const wa = (msg) => contact.whatsappNumber ? `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(msg)}` : null;
export const formatPrice = (n) => n == null ? "Price to be confirmed" : new Intl.NumberFormat("en-UG",{style:"currency",currency:"UGX",maximumFractionDigits:0}).format(n);
