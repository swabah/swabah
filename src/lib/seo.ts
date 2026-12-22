/**
 * Single source of truth for every page's <head>: title, description, canonical,
 * Open Graph / Twitter cards and JSON-LD structured data.
 *
 * Used twice:
 *  - in the browser by <SeoManager /> on every route change;
 *  - at build time by the prerender plugin in vite.config.ts, which writes one
 *    static HTML file per route so crawlers and link previews see the right tags
 *    without running JavaScript.
 *
 * Keep imports relative (no "@/"): vite.config.ts loads this file in Node.
 */
import { tiers } from "../data/brochure";
import { educationData } from "../data/education";
import { experienceData } from "../data/experience";
import { profile, socials } from "../data/profile";
import { projects } from "../data/projects";

export const SITE_URL = "https://swabah.vercel.app";
const NAME = profile.name;
const BRAND = "swabaaa.h";
const X_HANDLE = "@swabah";
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const PORTRAIT = `${SITE_URL}/ahmed-swabah.jpg`;

export const DEFAULT_TITLE = `${NAME} — Full Stack AI Engineer`;
const DEFAULT_DESCRIPTION =
	"Ahmed Swabah is a Full Stack AI Engineer in Kozhikode, Kerala, building production SaaS, AI agents, RAG pipelines and business websites with Next.js and LLMs.";

const LIGHT = "#F4F6EC";
const DARK = "#2B3513";

type JsonLd = Record<string, unknown>;

export type PageMeta = {
	title: string;
	description: string;
	path: string;
	type?: "website" | "article" | "profile";
	image?: string;
	imageAlt?: string;
	noindex?: boolean;
	themeColor?: string;
	jsonLd: JsonLd[];
};

/* ── helpers ────────────────────────────────────────────────────────────── */
const abs = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

const clip = (s: string, max = 158) => {
	const t = s.replace(/\s+/g, " ").trim();
	if (t.length <= max) return t;
	const cut = t.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

const breadcrumbs = (...items: [string, string][]): JsonLd => ({
	"@type": "BreadcrumbList",
	itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
		"@type": "ListItem",
		position: i + 1,
		name,
		item: abs(path),
	})),
});

/** First candidate that fits in a search result title (~65 characters). */
const pickTitle = (...candidates: (string | false | undefined)[]) => {
	const list = candidates.filter((c): c is string => !!c);
	return list.find((c) => c.length <= 65) ?? list[list.length - 1];
};

const inr = (price: string) => Number(price.replace(/[^\d]/g, ""));

/* ── shared entities ────────────────────────────────────────────────────── */
const personRef = { "@id": `${SITE_URL}/#person` };

const person: JsonLd = {
	"@type": "Person",
	...personRef,
	name: NAME,
	alternateName: BRAND,
	jobTitle: profile.role,
	description: profile.tagline,
	url: abs("/"),
	image: PORTRAIT,
	email: `mailto:${profile.email}`,
	telephone: profile.phone.replace(/\s/g, ""),
	address: {
		"@type": "PostalAddress",
		addressLocality: "Kozhikode",
		addressRegion: "Kerala",
		addressCountry: "IN",
	},
	sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
	knowsAbout: [
		"Full stack development",
		"Artificial intelligence",
		"Large language models",
		"Retrieval-augmented generation",
		"SaaS",
		"Next.js",
		"React",
		"TypeScript",
		"Node.js",
		"PostgreSQL",
		"pgvector",
		"LangChain",
		"Google Gemini",
		"Web design",
		"SEO",
	],
	worksFor: experienceData
		.filter((e) => e.isCurrent)
		.map((e) => ({ "@type": "Organization", name: e.company, ...(e.companyUrl && { sameAs: e.companyUrl }) })),
	alumniOf: educationData
		.filter((e) => e.type === "academic")
		.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
};

const website: JsonLd = {
	"@type": "WebSite",
	"@id": `${SITE_URL}/#website`,
	url: abs("/"),
	name: NAME,
	alternateName: BRAND,
	description: DEFAULT_DESCRIPTION,
	inLanguage: "en",
	publisher: personRef,
};

const service: JsonLd = {
	"@type": "ProfessionalService",
	"@id": `${SITE_URL}/#service`,
	name: `${NAME} — Websites, web apps and AI`,
	description:
		"Fixed-price business websites, online stores, custom web apps and AI features, built and supported by one engineer.",
	url: abs("/packages"),
	image: OG_IMAGE,
	telephone: profile.phone.replace(/\s/g, ""),
	email: profile.email,
	founder: personRef,
	areaServed: [{ "@type": "Country", name: "India" }],
	address: { "@type": "PostalAddress", addressLocality: "Kozhikode", addressRegion: "Kerala", addressCountry: "IN" },
	priceRange: `${tiers[0].price} – ${tiers[tiers.length - 1].price}+`,
	currenciesAccepted: "INR",
	hasOfferCatalog: {
		"@type": "OfferCatalog",
		name: "Website packages",
		itemListElement: tiers.map((t) => ({
			"@type": "Offer",
			name: `${t.name} website package`,
			description: clip(t.pitch, 200),
			url: abs(`/packages#${t.id}`),
			priceSpecification: {
				"@type": "PriceSpecification",
				price: inr(t.price),
				priceCurrency: "INR",
				...(t.priceLabel === "Starting from" && { minPrice: inr(t.price) }),
			},
		})),
	},
};

/* ── routes ─────────────────────────────────────────────────────────────── */
const notFound = (path: string): PageMeta => ({
	title: `Page not found — ${NAME}`,
	description: "This page doesn't exist. Head back to the home page or browse projects and website packages.",
	path,
	noindex: true,
	jsonLd: [],
});

export const getPageMeta = (rawPath: string): PageMeta => {
	const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : "/";

	if (path === "/")
		return {
			title: DEFAULT_TITLE,
			description: DEFAULT_DESCRIPTION,
			path,
			type: "profile",
			themeColor: DARK,
			jsonLd: [website, person, { "@type": "ProfilePage", url: abs("/"), mainEntity: personRef, isPartOf: { "@id": `${SITE_URL}/#website` } }],
		};

	if (path === "/projects")
		return {
			title: `Projects: SaaS, AI products and websites — ${NAME}`,
			description: clip(
				`${projects.length} projects by Full Stack AI Engineer ${NAME}: multi-tenant SaaS, AI and RAG products, client platforms and business websites, each with a case study.`,
			),
			path,
			jsonLd: [
				{
					"@type": "CollectionPage",
					url: abs(path),
					name: `Projects by ${NAME}`,
					author: personRef,
					mainEntity: {
						"@type": "ItemList",
						numberOfItems: projects.length,
						itemListElement: projects.map((p, i) => ({
							"@type": "ListItem",
							position: i + 1,
							url: abs(`/projects/${p.slug}`),
							name: p.name,
						})),
					},
				},
				breadcrumbs(["Projects", path]),
			],
		};

	const project = path.startsWith("/projects/") && projects.find((p) => `/projects/${p.slug}` === path);
	if (path.startsWith("/projects/")) {
		if (!project) return notFound(path);
		return {
			title: pickTitle(
				project.tagline && `${project.name}: ${project.tagline} — ${NAME}`,
				project.tagline && `${project.name}: ${project.tagline}`,
				`${project.name} case study — ${NAME}`,
			),
			description: clip(project.caseStudy?.overview ?? project.description),
			path,
			type: "article",
			jsonLd: [
				{
					"@type": "CreativeWork",
					"@id": `${abs(path)}#work`,
					name: project.name,
					headline: project.tagline ?? project.name,
					description: clip(project.description, 300),
					url: abs(path),
					author: personRef,
					creator: personRef,
					keywords: project.tech.join(", "),
					...(project.live && { sameAs: project.live }),
					...(project.github && { codeRepository: project.github }),
				},
				breadcrumbs(["Projects", "/projects"], [project.name, path]),
			],
		};
	}

	if (path === "/packages")
		return {
			title: `Website packages and pricing from ${tiers[0].price} — ${NAME}`,
			description: clip(
				`Five fixed-price website packages from ${tiers[0].price} to ${tiers[tiers.length - 1].price}+: business sites, online stores, bookings and custom web apps, with SEO, hosting help and support after launch.`,
			),
			path,
			jsonLd: [service, breadcrumbs(["Website packages", path])],
		};

	if (path === "/experience")
		return {
			title: `Experience — ${NAME}, Full Stack AI Engineer`,
			description: clip(
				`Work history of ${NAME}: ${experienceData.map((e) => `${e.role} at ${e.company}`).join(", ")}.`,
			),
			path,
			type: "profile",
			jsonLd: [{ "@type": "ProfilePage", url: abs(path), mainEntity: personRef }, breadcrumbs(["Experience", path])],
		};

	if (path === "/education")
		return {
			title: `Education — ${NAME}`,
			description: clip(
				`Education of ${NAME}: ${educationData.map((e) => e.degree).join(", ")}.`,
			),
			path,
			type: "profile",
			jsonLd: [{ "@type": "ProfilePage", url: abs(path), mainEntity: personRef }, breadcrumbs(["Education", path])],
		};

	return notFound(path);
};

/** Every indexable route, for prerendering and the sitemap. */
export const indexablePaths = () => [
	"/",
	"/projects",
	"/packages",
	"/experience",
	"/education",
	...projects.map((p) => `/projects/${p.slug}`),
];

/* ── rendering ──────────────────────────────────────────────────────────── */
type Tag = { tag: "meta" | "link"; attrs: Record<string, string> };

export const headTags = (m: PageMeta): Tag[] => {
	const url = abs(m.path);
	const image = m.image ?? OG_IMAGE;
	const imageAlt = m.imageAlt ?? `${NAME}, Full Stack AI Engineer`;
	const meta = (key: "name" | "property", k: string, content: string): Tag => ({ tag: "meta", attrs: { [key]: k, content } });
	return [
		meta("name", "description", m.description),
		meta("name", "robots", m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"),
		meta("name", "theme-color", m.themeColor ?? LIGHT),
		...(m.noindex ? [] : [{ tag: "link", attrs: { rel: "canonical", href: url } } as Tag]),
		meta("property", "og:site_name", NAME),
		meta("property", "og:locale", "en_IN"),
		meta("property", "og:type", m.type ?? "website"),
		meta("property", "og:title", m.title),
		meta("property", "og:description", m.description),
		meta("property", "og:url", url),
		meta("property", "og:image", image),
		meta("property", "og:image:width", "1200"),
		meta("property", "og:image:height", "630"),
		meta("property", "og:image:alt", imageAlt),
		meta("name", "twitter:card", "summary_large_image"),
		meta("name", "twitter:site", X_HANDLE),
		meta("name", "twitter:creator", X_HANDLE),
		meta("name", "twitter:title", m.title),
		meta("name", "twitter:description", m.description),
		meta("name", "twitter:image", image),
		meta("name", "twitter:image:alt", imageAlt),
	];
};

export const jsonLdText = (m: PageMeta) =>
	m.jsonLd.length ? JSON.stringify({ "@context": "https://schema.org", "@graph": m.jsonLd }).replace(/</g, "\\u003c") : "";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Static <head> markup for the prerendered HTML files. */
export const renderHead = (m: PageMeta) => {
	const tags = headTags(m).map(
		({ tag, attrs }) =>
			`<${tag} data-seo ${Object.entries(attrs)
				.map(([k, v]) => `${k}="${esc(v)}"`)
				.join(" ")} />`,
	);
	const ld = jsonLdText(m);
	return [
		`<title>${esc(m.title)}</title>`,
		...tags,
		...(ld ? [`<script data-seo type="application/ld+json">${ld}</script>`] : []),
	].join("\n    ");
};

/** Replaces the page's managed head tags in the browser. */
export const applyPageMeta = (m: PageMeta) => {
	document.title = m.title;
	document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
	for (const { tag, attrs } of headTags(m)) {
		const el = document.createElement(tag);
		el.setAttribute("data-seo", "");
		for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
		document.head.appendChild(el);
	}
	const ld = jsonLdText(m);
	if (ld) {
		const s = document.createElement("script");
		s.type = "application/ld+json";
		s.setAttribute("data-seo", "");
		s.textContent = ld;
		document.head.appendChild(s);
	}
};

/** sitemap.xml for every indexable route. */
export const renderSitemap = (lastmod: string) => {
	const priority = (p: string) => (p === "/" ? "1.0" : p === "/projects" || p === "/packages" ? "0.9" : p.startsWith("/projects/") ? "0.7" : "0.6");
	const urls = indexablePaths()
		.map((p) => `  <url><loc>${abs(p)}</loc><lastmod>${lastmod}</lastmod><priority>${priority(p)}</priority></url>`)
		.join("\n");
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

export const renderRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
