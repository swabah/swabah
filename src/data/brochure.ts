import { profile } from "./profile";

// Website packages brochure (2026). Single source for /packages and the home teaser.
export const contact = profile;

export const brochurePdf = "/Website-Packages-Brochure.pdf";

export type Tier = {
	id: string;
	no: string;
	name: string;
	tagline: string;
	priceLabel: "Fixed price" | "Starting from";
	price: string;
	summary: string;
	pitch: string;
	tone: "light" | "lime" | "olive";
	meta: { label: string; value: string }[];
	includesHeading: string;
	features: string[];
};

export const tiers: Tier[] = [
	{
		id: "starter",
		no: "01",
		name: "Starter",
		tagline: "Getting online fast",
		priceLabel: "Fixed price",
		price: "₹8,000",
		summary: "1 to 4 pages · 3 to 5 days",
		pitch: "A clean, fast website that puts your business online and brings in enquiries.",
		tone: "light",
		meta: [
			{ label: "Delivery", value: "3 to 5 working days" },
			{ label: "Revisions", value: "1 round" },
			{ label: "Free support", value: "15 days" },
			{ label: "Renewal", value: "₹3,000 / year from year 2" },
		],
		includesHeading: "What you get",
		features: [
			"One-page site (6 sections) or 4 pages",
			"Premium template in your logo and colours",
			"Mobile friendly and fast loading",
			"WhatsApp chat and click-to-call buttons",
			"Contact form that sends enquiries to your email",
			"Google Maps location and social links",
			"Basic SEO: titles, descriptions, sitemap",
			"SSL certificate (https)",
			"Domain (.com or .in) and hosting for year 1",
		],
	},
	{
		id: "standard",
		no: "02",
		name: "Standard",
		tagline: "Winning leads",
		priceLabel: "Fixed price",
		price: "₹15,000",
		summary: "Up to 6 pages · 7 to 10 days",
		pitch: "A complete business website that captures leads and shows up on Google.",
		tone: "light",
		meta: [
			{ label: "Delivery", value: "7 to 10 working days" },
			{ label: "Revisions", value: "2 rounds" },
			{ label: "Free support", value: "1 month" },
			{ label: "Renewal", value: "₹5,000 / year from year 2" },
		],
		includesHeading: "Everything in Starter, plus",
		features: [
			"Up to 6 pages",
			"Design styled fully to your brand",
			"Enquiry form saved to Google Sheet and email",
			"Catalogue of up to 20 products or services",
			"Gallery, testimonials and FAQ section",
			"Google Analytics and Search Console setup",
			"Google Business Profile setup",
			"One professional email (info@yourdomain)",
		],
	},
	{
		id: "business",
		no: "03",
		name: "Business",
		tagline: "Growing and ranking",
		priceLabel: "Fixed price",
		price: "₹25,000",
		summary: "Up to 10 pages · 2 to 3 weeks",
		pitch: "A custom designed website you update yourself, built to rank and convert.",
		tone: "light",
		meta: [
			{ label: "Delivery", value: "2 to 3 weeks" },
			{ label: "Revisions", value: "3 rounds" },
			{ label: "Free support", value: "2 months" },
			{ label: "Renewal", value: "₹8,000 / year from year 2" },
		],
		includesHeading: "Everything in Standard, plus",
		features: [
			"Up to 10 pages",
			"Custom design, mockup approved before build",
			"Edit content yourself with a CMS",
			"Blog or news section",
			"Two languages (e.g. English and Malayalam)",
			"Multi-step forms with file upload and auto reply",
			"Appointment or booking request form",
			"WhatsApp button with a ready message per item",
			"Local SEO, schema and 90+ PageSpeed target",
			"Announcement bar or popup for offers",
		],
	},
	{
		id: "pro",
		no: "04",
		name: "Pro",
		tagline: "Selling and booking online",
		priceLabel: "Fixed price",
		price: "₹50,000",
		summary: "Payments + logins · 4 to 6 weeks",
		pitch: "Take payments, give customers accounts and run it all from an admin panel.",
		tone: "lime",
		meta: [
			{ label: "Delivery", value: "4 to 6 weeks" },
			{ label: "Revisions", value: "3 rounds + change list" },
			{ label: "Free support", value: "3 months" },
			{ label: "Renewal", value: "₹15,000 / year from year 2" },
		],
		includesHeading: "Everything in Business, plus",
		features: [
			"Up to 15 pages plus dashboards",
			"Razorpay payments: UPI, cards, net banking",
			"Automatic email receipts and notifications",
			"Customer login: profile, history, receipts",
			"Admin panel with Excel report export",
			"One core module: online store, bookings, memberships or registrations",
			"Up to three languages",
			"Advanced SEO and keyword planning",
			"Daily backups and protected admin access",
		],
	},
	{
		id: "enterprise",
		no: "05",
		name: "Enterprise",
		tagline: "Running the business online",
		priceLabel: "Starting from",
		price: "₹1,00,000",
		summary: "Custom web app · 8 to 12 weeks",
		pitch: "A custom web app built around your workflow, priced after a free scoping call.",
		tone: "olive",
		meta: [
			{ label: "Delivery", value: "8 to 12 weeks, in milestones" },
			{ label: "Revisions", value: "4 rounds + change list" },
			{ label: "Free support", value: "6 months" },
			{ label: "Renewal", value: "₹30,000 / year from year 2" },
		],
		includesHeading: "Everything in Pro, plus",
		features: [
			"Requirement study and planning session",
			"Multiple user roles with own dashboards",
			"Up to 3 core modules, or one full system",
			"LMS, marketplace, CRM, inventory or booking engine",
			"Subscriptions, instalments, recurring billing",
			"GST-ready invoices (if applicable)",
			"Reports and analytics dashboard",
			"WhatsApp Business API notifications",
			"Integrations: shipping, accounting, Zoho, Google",
			"Installable on phones as an app (PWA)",
			"Role-based access, activity logs, backups",
			"Documentation and full code handover",
		],
	},
];

export const compareRows: { label: string; values: string[] }[] = [
	{ label: "Price", values: ["₹8,000", "₹15,000", "₹25,000", "₹50,000", "From ₹1,00,000"] },
	{ label: "Pages", values: ["1 to 4", "Up to 6", "Up to 10", "Up to 15", "No fixed limit"] },
	{ label: "Design", values: ["Template", "Brand styled", "Custom", "Custom", "Custom + UX plan"] },
	{ label: "You edit content", values: ["No", "No", "Yes, CMS", "Yes, admin panel", "Yes, full admin"] },
	{ label: "Languages", values: ["1", "1", "2", "Up to 3", "Up to 3"] },
	{ label: "Online payments", values: ["No", "No", "Add-on", "Yes", "Yes, recurring"] },
	{ label: "Customer login", values: ["No", "No", "No", "Yes", "Yes, multi-role"] },
	{ label: "Delivery", values: ["3 to 5 days", "7 to 10 days", "2 to 3 weeks", "4 to 6 weeks", "8 to 12 weeks"] },
	{ label: "Free support", values: ["15 days", "1 month", "2 months", "3 months", "6 months"] },
	{ label: "Renewal per year", values: ["₹3,000", "₹5,000", "₹8,000", "₹15,000", "₹30,000"] },
];

export const fitRows: { who: string; tier: string; label: string }[] = [
	{ who: "Personal brand, freelancer, new business or event page", tier: "starter", label: "Starter · ₹8,000" },
	{ who: "Shop, restaurant, clinic, salon or consultant showing services", tier: "standard", label: "Standard · ₹15,000" },
	{ who: "Institute, agency, real estate or travel business posting updates", tier: "business", label: "Business · ₹25,000" },
	{ who: "Online store, bookings, memberships or paid registrations", tier: "pro", label: "Pro · ₹50,000" },
	{ who: "Learning platform, marketplace, CRM or your own SaaS", tier: "enterprise", label: "Enterprise · from ₹1,00,000" },
];

export const addons: { name: string; price: string }[] = [
	{ name: "Extra page", price: "₹1,000 to ₹1,500 per page" },
	{ name: "Extra language", price: "₹3,000 (Starter to Business)" },
	{ name: "Logo design", price: "₹2,000 to ₹5,000" },
	{ name: "Content writing", price: "₹500 per page" },
	{ name: "Blog section", price: "₹3,000 (Starter, Standard)" },
	{ name: "Payment button", price: "₹5,000 (Standard, Business)" },
	{ name: "Extra 50 products", price: "₹2,000" },
	{ name: "Extra core module", price: "₹15,000 to ₹20,000 (Pro)" },
	{ name: "WhatsApp API setup", price: "₹5,000 plus Meta’s charges" },
	{ name: "Monthly SEO", price: "₹5,000 per month" },
	{ name: "Express delivery", price: "20% extra" },
	{ name: "Mobile app", price: "Quoted separately" },
];

export const addonsNote =
	"Extra revision round ₹1,000 · Extra email address ₹500. Not included: paid ads, third-party running costs (WhatsApp messages, SMS, video hosting) and Razorpay fees (about 2% per payment).";

export const steps: { title: string; text: string }[] = [
	{ title: "Talk", text: "A free call to understand your business and pick the right package." },
	{ title: "Design", text: "You see the layout first and approve it before I build." },
	{ title: "Build", text: "I develop the site and share a preview link for your review." },
	{ title: "Launch", text: "We go live, and I stay on for support and renewals." },
];

export const paymentTerms = [
	"Starter to Business: 50% advance, 50% before launch",
	"Pro and Enterprise: 40% advance, 30% at design approval, 30% before launch",
	"Full ownership handed over on final payment",
	"GST extra if applicable · prices valid 30 days",
];

export const youProvide = [
	"Logo and brand colours",
	"Text, prices and product or service details",
	"Photos of your work, products or team",
	"Existing domain or hosting logins, if any",
];
