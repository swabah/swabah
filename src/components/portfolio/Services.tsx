import { ArrowUpRight, BrainCircuit, Globe, LayoutDashboard, ShoppingBag, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, Tag } from "./primitives";

const services = [
	{
		icon: Globe,
		lead: "Business",
		rest: "websites",
		text: "Get found on Google and turn visitors into enquiries.",
		price: "From ₹8,000",
		to: "/packages#starter",
	},
	{
		icon: ShoppingBag,
		lead: "Online",
		rest: "stores and bookings",
		text: "Sell, take bookings and accept payments online.",
		price: "From ₹50,000",
		to: "/packages#pro",
	},
	{
		icon: LayoutDashboard,
		lead: "Custom",
		rest: "web apps and SaaS",
		text: "Dashboards, LMS, CRM and multi-tenant SaaS built around your workflow.",
		price: "From ₹1,00,000",
		to: "/packages#enterprise",
	},
	{
		icon: BrainCircuit,
		lead: "AI",
		rest: "features and agents",
		text: "Chat with your data, document extraction, vector search and face recognition inside your product.",
		price: "Scoped on a free call",
		to: "/projects?filter=ai",
	},
];

/** Brochure "What I build" slide: a lime hub wired to four olive service cards. */
export const Services = () => (
	<section id="services" className="py-20 md:py-28">
		<div className="container">
			<div className="grid items-center gap-6 lg:grid-cols-[1fr_96px_1.25fr] lg:gap-0">
				<Reveal>
					<div className="rounded-card md:rounded-panel bg-lime p-8 md:p-12 text-ink">
						<Tag className="bg-card">What I build</Tag>
						<span className="mt-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-card">
							<Target className="h-6 w-6" />
						</span>
						<h2 className="mt-6 text-3xl md:text-[2.6rem] font-bold leading-[1.1] tracking-tight">
							Websites, apps and AI that <span className="font-script text-moss">work</span> for your business.
						</h2>
						<p className="mt-4 text-olive-soft">
							Fixed-price packages for businesses, and full-stack AI engineering for product teams.
						</p>
						<Link
							to="/packages"
							className="group mt-8 inline-flex items-center gap-2 rounded-full bg-olive px-5 py-3 text-sm font-semibold text-lime"
						>
							See packages and prices
							<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
						</Link>
					</div>
				</Reveal>

				{/* Connectors */}
				<svg
					aria-hidden
					viewBox="0 0 96 400"
					preserveAspectRatio="none"
					className="hidden lg:block h-full w-full"
				>
					{[50, 150, 250, 350].map((y, i) => (
						<path
							key={y}
							d={`M0 200 C 48 200, 48 ${y}, 96 ${y}`}
							fill="none"
							stroke={["#9DC04A", "#8EA83A", "#7F9E2E", "#5E7D17"][i]}
							strokeWidth="7"
							strokeLinecap="round"
							vectorEffect="non-scaling-stroke"
						/>
					))}
				</svg>

				<div className="grid gap-3">
					{services.map(({ icon: Icon, lead, rest, text, price, to }, i) => (
						<Reveal key={lead} delay={i * 0.08}>
							<Link
								to={to}
								className="group flex items-start gap-4 rounded-card bg-olive p-5 md:p-6 text-paper transition-transform hover:-translate-y-0.5"
							>
								<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-paper/10 text-lime">
									<Icon className="h-5 w-5" />
								</span>
								<span className="min-w-0 flex-1">
									<span className="block text-lg font-bold">
										<span className="text-lime">{lead}</span> {rest}
									</span>
									<span className="mt-1 block text-sm text-olive-mist">{text}</span>
									<span className="mt-3 inline-block rounded-full bg-paper/10 px-3 py-1 text-xs font-semibold text-lime">
										{price}
									</span>
								</span>
								<ArrowUpRight className="h-5 w-5 shrink-0 text-olive-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
							</Link>
						</Reveal>
					))}
				</div>
			</div>
		</div>
	</section>
);
