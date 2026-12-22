import { BrainCircuit, MapPin, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { Reveal, Tag } from "./primitives";

const promises = [
	{
		icon: MessageCircle,
		title: "You work directly with the engineer",
		text: "No middlemen, no hand-offs, quick answers.",
	},
	{
		icon: Zap,
		title: "Modern, fast tech",
		text: "Next.js, TypeScript, Hono, tRPC and PostgreSQL.",
		solid: true,
	},
	{
		icon: BrainCircuit,
		title: "AI where it earns its place",
		text: "RAG, structured extraction, vector search and vision.",
	},
	{
		icon: ShieldCheck,
		title: "Support after launch",
		text: "Clear renewals, backups and someone who answers.",
	},
];

export const About = () => (
	<section id="about" className="py-20 md:py-28">
		<div className="container grid gap-12 lg:grid-cols-[1.1fr_1px_1fr] lg:gap-14">
			<Reveal>
				<Tag>About me</Tag>
				<h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight">
					One engineer, from <span className="font-script text-moss">idea</span> to launch.
				</h2>
				<p className="mt-6 text-lg md:text-xl font-medium leading-relaxed text-foreground">
					I'm a self-taught {profile.role} who turns ideas into working products.
				</p>
				<p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
					I learned by building and shipping: multi-tenant SaaS, RAG assistants, AI extraction pipelines and
					client websites. Today I combine engineering with product thinking, marketing and SEO to solve real
					business problems, for teams that hire me and businesses that need a site that works.
				</p>

				<div className="mt-8 grid grid-cols-3 gap-3 rounded-card bg-lime p-5 sm:p-7 text-ink">
					<div>
						<p className="text-3xl sm:text-4xl font-extrabold">13+</p>
						<p className="mt-1 text-xs sm:text-sm text-olive-soft">Live projects in travel, education, e-commerce and AI</p>
					</div>
					<div>
						<p className="text-3xl sm:text-4xl font-extrabold">3+</p>
						<p className="mt-1 text-xs sm:text-sm text-olive-soft">Years building for the web</p>
					</div>
					<div>
						<p className="text-3xl sm:text-4xl font-extrabold">{projects.length}</p>
						<p className="mt-1 text-xs sm:text-sm text-olive-soft">Projects in this portfolio</p>
					</div>
				</div>

				<div className="mt-5 flex flex-wrap gap-2">
					<span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
						<MapPin className="h-4 w-4 text-moss" />
						{profile.location}
					</span>
					<span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold">
						<span className="relative flex h-2 w-2">
							<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-60" />
							<span className="relative inline-flex h-2 w-2 rounded-full bg-moss" />
						</span>
						Open to full-time roles and projects
					</span>
				</div>
			</Reveal>

			<div className="hidden lg:block bg-border" />

			<div className="flex flex-col justify-center gap-3">
				{promises.map(({ icon: Icon, title, text, solid }, i) => (
					<Reveal key={title} delay={0.1 + i * 0.08}>
						<div className="flex items-start gap-4 rounded-card border border-border bg-card p-5">
							<span
								className={
									solid
										? "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive text-lime"
										: "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-ink"
								}
							>
								<Icon className="h-5 w-5" />
							</span>
							<p className="leading-snug">
								<span className="block font-bold">{title}</span>
								<span className="text-sm text-muted-foreground">{text}</span>
							</p>
						</div>
					</Reveal>
				))}
				<Reveal delay={0.45}>
					<p className="rounded-card border-2 border-dashed border-leaf/60 bg-lime-pale px-6 py-5 text-center font-bold text-ink">
						One engineer. One clear price. Long-term support.
					</p>
				</Reveal>
			</div>
		</div>
	</section>
);
