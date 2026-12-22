import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { isAIProject, type Project } from "@/data/projects";

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Brochure "Built and live" card: coloured name band over a white body. */
export const ProjectCard = ({ project: p, tone }: { project: Project; tone: "lime" | "olive" | "plain" }) => {
	const ai = isAIProject(p);
	return (
		<article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
			<div
				className={cn(
					"flex items-start justify-between gap-3 px-6 pt-6 pb-5",
					tone === "lime" && "bg-lime text-ink",
					tone === "olive" && "bg-olive text-paper",
					tone === "plain" && "bg-lime-pale/60 text-ink",
				)}
			>
				<h3 className="text-xl md:text-2xl font-bold tracking-tight">
					<Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
						{p.name}
					</Link>
				</h3>
				<span
					className={cn(
						"flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
						tone === "olive" ? "bg-lime text-ink" : "bg-card text-ink",
					)}
				>
					<ArrowUpRight className="h-4 w-4" />
				</span>
			</div>

			<div className="flex flex-1 flex-col px-6 pt-5 pb-6">
				<div className="flex flex-wrap gap-1.5">
					{p.featured && (
						<span className="rounded-full bg-olive px-2.5 py-0.5 text-[11px] font-semibold text-lime">Featured</span>
					)}
					{ai && (
						<span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-semibold text-ink">
							<Sparkles className="h-3 w-3" /> AI
						</span>
					)}
				</div>
				<p className={cn("text-sm text-muted-foreground leading-relaxed line-clamp-3", (p.featured || ai) && "mt-3")}>
					{p.tagline ?? p.description}
				</p>
				<div className="mt-4 flex flex-wrap gap-1.5">
					{p.tech.slice(0, 4).map((t) => (
						<span key={t} className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-foreground/70">
							{t}
						</span>
					))}
					{p.tech.length > 4 && (
						<span className="px-1 py-0.5 text-[11px] font-medium text-muted-foreground">+{p.tech.length - 4}</span>
					)}
				</div>
				<div className="relative z-10 mt-auto flex items-center gap-4 pt-5 text-xs font-semibold">
					{p.live && (
						<a href={p.live} target="_blank" rel="noreferrer" className="truncate text-moss hover:underline">
							{host(p.live)}
						</a>
					)}
					{p.github && (
						<a
							href={p.github}
							target="_blank"
							rel="noreferrer"
							aria-label={`${p.name} on GitHub`}
							className="ml-auto inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
						>
							<Github className="h-4 w-4" /> Code
						</a>
					)}
				</div>
			</div>
		</article>
	);
};
