import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { isAIProject, projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal, SectionHead } from "./primitives";

const filters = [
	{ id: "all", label: "All", test: () => true },
	{ id: "featured", label: "Featured", test: (p: (typeof projects)[number]) => !!p.featured },
	{ id: "ai", label: "AI", test: isAIProject },
	{ id: "live", label: "Live", test: (p: (typeof projects)[number]) => !!p.live },
] as const;

export const Projects = () => {
	const [params, setParams] = useSearchParams();
	const active = filters.find((f) => f.id === params.get("filter")) ?? filters[0];

	const list = projects
		.filter(active.test)
		.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

	return (
		<section className="pt-28 pb-20 md:pt-32 md:pb-28">
			<div className="container">
				<SectionHead
					as="h1"
					tag="Work"
					title="Everything I've"
					highlight="built"
					lead="SaaS platforms, AI products, client websites and open-source experiments. Open any card for the full case study."
				/>

				<div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
					{filters.map((f) => {
						const count = projects.filter(f.test).length;
						const on = f.id === active.id;
						return (
							<button
								key={f.id}
								type="button"
								role="tab"
								aria-selected={on}
								onClick={() => setParams(f.id === "all" ? {} : { filter: f.id }, { replace: true })}
								className={cn(
									"rounded-full px-4 py-2 text-sm font-semibold transition-colors",
									on ? "bg-olive text-lime" : "border border-border bg-card text-olive-soft hover:text-ink",
								)}
							>
								{f.label} <span className={on ? "text-lime/70" : "text-muted-foreground"}>{count}</span>
							</button>
						);
					})}
				</div>

				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{list.map((p, i) => (
						<Reveal key={p.slug} delay={(i % 3) * 0.06}>
							<ProjectCard project={p} tone={p.featured ? (i % 2 === 0 ? "lime" : "olive") : "plain"} />
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
};
