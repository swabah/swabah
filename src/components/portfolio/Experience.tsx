import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { experienceData, type ExperienceItem } from "@/data/experience";
import { PillLink, Reveal, SectionHead } from "./primitives";

const Row = ({ item, last }: { item: ExperienceItem; last: boolean }) => (
	<div className="grid gap-3 md:grid-cols-[200px_32px_1fr] md:gap-6">
		<div className="md:pt-7 md:text-right">
			<p className="text-sm font-bold">{item.period}</p>
			{item.duration && <p className="text-xs text-muted-foreground">{item.duration}</p>}
		</div>

		<div className="relative hidden md:flex justify-center">
			<span
				className={cn(
					"relative z-10 mt-7 flex h-4 w-4 items-center justify-center rounded-full border-2",
					item.isCurrent ? "border-moss bg-lime" : "border-leaf bg-paper",
				)}
			>
				{item.isCurrent && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />}
			</span>
			{!last && <span className="absolute top-9 bottom-[-1.5rem] w-px border-l-2 border-dashed border-leaf/50" />}
		</div>

		<article
			className={cn(
				"rounded-card border p-6 md:p-8",
				item.isCurrent ? "bg-olive text-paper border-transparent" : "bg-card border-border",
			)}
		>
			<div className="flex flex-wrap items-center gap-2">
				{item.isCurrent && (
					<span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">Current role</span>
				)}
				<span
					className={cn(
						"rounded-full px-3 py-1 text-xs font-semibold",
						item.isCurrent ? "bg-paper/10 text-lime" : "bg-lime-pale text-ink",
					)}
				>
					{item.type}
				</span>
				<span className={cn("inline-flex items-center gap-1 text-xs", item.isCurrent ? "text-olive-mist" : "text-muted-foreground")}>
					<MapPin className="h-3.5 w-3.5" />
					{item.location}
				</span>
			</div>

			<h3 className="mt-4 text-2xl font-bold tracking-tight">{item.role}</h3>
			{item.companyUrl ? (
				<a
					href={item.companyUrl}
					target="_blank"
					rel="noreferrer"
					className={cn(
						"mt-1 inline-flex items-center gap-1 font-semibold hover:underline",
						item.isCurrent ? "text-lime" : "text-moss",
					)}
				>
					{item.company}
					<ArrowUpRight className="h-4 w-4" />
				</a>
			) : (
				<p className={cn("mt-1 font-semibold", item.isCurrent ? "text-lime" : "text-moss")}>{item.company}</p>
			)}

			{item.description && (
				<p className={cn("mt-4 leading-relaxed", item.isCurrent ? "text-olive-mist" : "text-muted-foreground")}>
					{item.description}
				</p>
			)}

			{item.highlights && item.highlights.length > 0 && (
				<ul className="mt-4 grid gap-2">
					{item.highlights.map((h) => (
						<li key={h} className="flex gap-2.5 text-sm">
							<CheckCircle2 className={cn("mt-0.5 h-4 w-4 shrink-0", item.isCurrent ? "text-lime" : "text-moss")} />
							<span className={item.isCurrent ? "text-paper/90" : "text-foreground/85"}>{h}</span>
						</li>
					))}
				</ul>
			)}

			<div className="mt-5 flex flex-wrap gap-1.5">
				{item.skills.map((s) => (
					<span
						key={s}
						className={cn(
							"rounded-full px-2.5 py-1 text-[11px] font-semibold",
							item.isCurrent ? "bg-paper/10 text-paper" : "border border-border text-foreground/70",
						)}
					>
						{s}
					</span>
				))}
			</div>
		</article>
	</div>
);

type ExperienceProps = { isPreview?: boolean };

export const Experience = ({ isPreview = false }: ExperienceProps) => {
	const [filter, setFilter] = useState("all");

	const sorted = [...experienceData].sort((a, b) => Number(!!b.isCurrent) - Number(!!a.isCurrent));
	const types = Array.from(new Set(experienceData.map((d) => d.type)));
	const filters = [
		{ id: "all", label: `All (${experienceData.length})` },
		{ id: "current", label: `Current (${experienceData.filter((d) => d.isCurrent).length})` },
		...types.map((t) => ({ id: t, label: `${t} (${experienceData.filter((d) => d.type === t).length})` })),
	];

	const filtered = sorted.filter((d) => (filter === "all" ? true : filter === "current" ? d.isCurrent : d.type === filter));
	const shown = isPreview ? sorted.slice(0, 3) : filtered;

	return (
		<section id="experience" className="py-20 md:py-28">
			<div className="container">
				<SectionHead
					tag="Career path"
					title="Where I've"
					highlight="worked"
					lead="Full-stack and AI engineering across product companies, agencies and non-profits."
					action={
						isPreview ? (
							<PillLink to="/experience" variant="outline" arrow>
								Full timeline
							</PillLink>
						) : undefined
					}
				/>

				{!isPreview && (
					<div className="mb-10 flex flex-wrap gap-2">
						{filters.map((f) => (
							<button
								key={f.id}
								type="button"
								onClick={() => setFilter(f.id)}
								className={cn(
									"rounded-full px-4 py-2 text-sm font-semibold transition-colors",
									filter === f.id ? "bg-olive text-lime" : "border border-border bg-card text-olive-soft hover:text-ink",
								)}
							>
								{f.label}
							</button>
						))}
					</div>
				)}

				<div className="grid gap-6">
					{shown.map((item, i) => (
						<Reveal key={item.id} delay={Math.min(i, 3) * 0.06}>
							<Row item={item} last={i === shown.length - 1} />
						</Reveal>
					))}
					{shown.length === 0 && (
						<p className="rounded-card border border-dashed border-border p-10 text-center text-muted-foreground">
							No roles match this filter.
						</p>
					)}
				</div>
			</div>
		</section>
	);
};
