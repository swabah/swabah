import { BookOpen, Calendar, GraduationCap, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { educationData } from "@/data/education";
import { PillLink, Reveal, SectionHead } from "./primitives";

type EducationProps = { isPreview?: boolean };

export const Education = ({ isPreview = false }: EducationProps) => {
	const shown = isPreview ? educationData.slice(0, 2) : educationData;

	return (
		<section id="education" className="py-20 md:py-28">
			<div className="container">
				<SectionHead
					as={isPreview ? "h2" : "h1"}
					tag="Education"
					title="Where I"
					highlight="learned"
					lead="A computer applications degree alongside integrated Islamic studies, and the rest learned by shipping."
					action={
						isPreview ? (
							<PillLink to="/education" variant="outline" arrow>
								All education
							</PillLink>
						) : undefined
					}
				/>

				<div className="grid gap-4 md:grid-cols-2">
					{shown.map((e, i) => {
						const Icon = e.type === "academic" ? GraduationCap : BookOpen;
						const lead = i === 0;
						return (
							<Reveal key={e.id} delay={(i % 2) * 0.08} className={cn(lead && !isPreview && "md:col-span-2")}>
								<article
									className={cn(
										"flex h-full flex-col rounded-card border p-6 md:p-8",
										lead ? "bg-lime text-ink border-transparent" : "bg-card border-border",
									)}
								>
									<div className="flex items-start justify-between gap-4">
										<span
											className={cn(
												"flex h-12 w-12 items-center justify-center rounded-2xl",
												lead ? "bg-olive text-lime" : "bg-lime-pale text-ink",
											)}
										>
											<Icon className="h-6 w-6" />
										</span>
										<span
											className={cn(
												"inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
												lead ? "bg-card text-ink" : "border border-border text-foreground/80",
											)}
										>
											<Calendar className="h-3.5 w-3.5" />
											{e.period}
										</span>
									</div>
									<p className={cn("mt-6 text-xs font-semibold", lead ? "text-olive-soft" : "text-moss")}>
										{e.type === "academic" ? "Academic" : "Islamic studies"}
									</p>
									<h3 className="mt-1 text-xl md:text-2xl font-bold tracking-tight">{e.degree}</h3>
									<p className={cn("mt-1 font-semibold", lead ? "text-ink/80" : "text-foreground/80")}>{e.institution}</p>
									{e.location && (
										<p className={cn("mt-2 inline-flex items-center gap-1 text-xs", lead ? "text-olive-soft" : "text-muted-foreground")}>
											<MapPin className="h-3.5 w-3.5" />
											{e.location}
										</p>
									)}
									{e.description && (
										<p className={cn("mt-4 text-sm leading-relaxed", lead ? "text-olive-soft" : "text-muted-foreground")}>
											{e.description}
										</p>
									)}
								</article>
							</Reveal>
						);
					})}
				</div>
			</div>
		</section>
	);
};
