import { BrainCircuit, Database, Layers, Server, Wrench, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHead } from "./primitives";

type Group = {
	title: string;
	icon: typeof Layers;
	items: string[];
	note?: string;
	span?: string;
	tone?: "olive" | "lime";
};

const toneClass = {
	olive: "bg-olive text-paper border-transparent",
	lime: "bg-lime text-ink border-transparent",
};

const groups: Group[] = [
	{
		title: "AI & LLMs",
		icon: BrainCircuit,
		note: "Shipped in Orbli, FinSight AI, Naadi Loop, Present AI and Haber AI.",
		items: [
			"Gemini API",
			"LangChain",
			"RAG pipelines",
			"pgvector",
			"MongoDB Atlas Vector Search",
			"Structured JSON extraction",
			"Face-api.js",
			"AWS Rekognition",
			"Hugging Face",
			"Ollama",
			"Prompt engineering",
		],
		span: "lg:col-span-2",
		tone: "olive",
	},
	{
		title: "Frontend",
		icon: Layers,
		items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "TanStack Router", "shadcn/ui", "Framer Motion", "Astro", "PWA"],
		tone: "lime",
	},
	{
		title: "Backend & real-time",
		icon: Server,
		items: ["Node.js", "Hono", "tRPC v11", "Express", "Bun", "REST APIs", "Server Actions", "SSE", "WebSockets"],
	},
	{
		title: "Data",
		icon: Database,
		items: ["PostgreSQL (Neon)", "Drizzle ORM", "Prisma ORM", "Upstash Redis", "Supabase", "MongoDB"],
	},
	{
		title: "SaaS systems",
		icon: Workflow,
		items: ["Multi-tenancy", "RBAC", "Better Auth", "Inngest", "Razorpay", "Resend", "Cloudinary", "AWS S3"],
	},
	{
		title: "Testing & tooling",
		icon: Wrench,
		items: ["Vitest", "Testcontainers", "Docker", "Git & GitHub", "Biome", "Vercel CI/CD", "Figma"],
		span: "lg:col-span-3",
	},
];

export const Skills = () => (
	<section id="skills" className="py-20 md:py-28">
		<div className="container">
			<SectionHead
				tag="Tech stack"
				title="The stack I"
				highlight="ship with"
				lead="A pragmatic, type-safe stack chosen for speed, scale and a clean hand-over, with AI built in where it pays off."
			/>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{groups.map(({ title, icon: Icon, items, note, span, tone }, i) => {
					const dark = tone === "olive";
					return (
					<Reveal key={title} delay={(i % 3) * 0.08} className={span}>
						<div className={cn("h-full rounded-card border border-border bg-card p-6 md:p-8", tone && toneClass[tone])}>
							<div className="flex items-center gap-3">
								<span
									className={cn(
										"flex h-10 w-10 items-center justify-center rounded-2xl",
										dark ? "bg-lime text-ink" : "bg-ink/5 text-ink",
									)}
								>
									<Icon className="h-5 w-5" />
								</span>
								<h3 className="text-lg font-bold">{title}</h3>
							</div>
							{note && <p className="mt-3 text-sm text-olive-mist">{note}</p>}
							<div className="mt-5 flex flex-wrap gap-2">
								{items.map((s) => (
									<span
										key={s}
										className={cn(
											"rounded-full px-3 py-1.5 text-xs font-semibold",
											dark ? "bg-paper/10 text-lime" : "bg-card/70 text-ink border border-ink/10",
										)}
									>
										{s}
									</span>
								))}
							</div>
						</div>
					</Reveal>
					);
				})}
			</div>
		</div>
	</section>
);
