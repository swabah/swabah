import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { PillLink, Reveal, SectionHead } from "./primitives";

/** Home "Featured work" section, brochure "Built and live" slide. */
export const ProjectsPreview = () => {
	const featured = projects.filter((p) => p.featured);
	return (
		<section id="work" className="py-20 md:py-28 border-y border-border bg-card/50">
			<div className="container">
				<SectionHead
					tag="Featured work"
					title="Built and"
					highlight="live"
					lead="Production SaaS, AI products and client platforms, each one designed, built and shipped by me."
					action={
						<PillLink to="/projects" variant="outline" arrow>
							All {projects.length} projects
						</PillLink>
					}
				/>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{featured.map((p, i) => (
						<Reveal key={p.slug} delay={(i % 3) * 0.08}>
							<ProjectCard project={p} tone={i % 2 === 0 ? "lime" : "olive"} />
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
};
