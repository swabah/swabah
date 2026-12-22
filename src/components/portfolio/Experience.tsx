import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { experienceData, type ExperienceItem } from "@/data/experience";
import { profile } from "@/data/profile";
import { PillLink, Reveal, SectionHead, ease } from "./primitives";

/* ── Timeline maths: place each role on a shared year axis ─────────────── */
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const toMonths = (s: string, now: Date) => {
	const t = s.trim().toLowerCase();
	if (t === "present") return now.getFullYear() * 12 + now.getMonth();
	const [a, b] = t.split(/\s+/);
	const m = MONTHS.indexOf(a.slice(0, 3));
	return m >= 0 ? Number(b) * 12 + m : Number(a) * 12;
};

const useAxis = (items: ExperienceItem[]) => {
	const now = new Date();
	const spans = items.map((i) => {
		const [from, to = "Present"] = i.period.split(/\s+[-–]\s+/);
		return { start: toMonths(from, now), end: toMonths(to, now) };
	});
	const min = Math.min(...spans.map((s) => s.start));
	const max = Math.max(...spans.map((s) => s.end));
	const years: number[] = [];
	for (let y = Math.floor(min / 12); y <= Math.floor(max / 12); y++) years.push(y);
	const pct = (v: number) => ((v - min) / (max - min || 1)) * 100;
	return { bars: spans.map((s) => ({ left: pct(s.start), width: Math.max(pct(s.end) - pct(s.start), 2) })), years, pct };
};

/* ── Detail panel ───────────────────────────────────────────────────────── */
const Detail = ({ item, index }: { item: ExperienceItem; index: number }) => (
	<div className="relative overflow-hidden rounded-card bg-olive p-7 text-paper md:p-10">
		<span
			aria-hidden
			className="pointer-events-none absolute -right-4 -top-8 text-[10rem] font-extrabold leading-none tracking-tighter text-paper/[0.04]"
		>
			{String(index + 1).padStart(2, "0")}
		</span>

		<div className="relative flex flex-wrap items-center gap-2 text-xs font-semibold">
			{item.isCurrent && (
				<span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-ink">
					<span className="h-1.5 w-1.5 rounded-full bg-ink" /> Current
				</span>
			)}
			<span className="rounded-full bg-paper/10 px-3 py-1 text-lime">{item.type}</span>
			{item.duration && <span className="rounded-full bg-paper/10 px-3 py-1 text-paper/80">{item.duration}</span>}
		</div>

		<h3 className="relative mt-6 text-3xl font-extrabold tracking-tight md:text-4xl">{item.role}</h3>
		<div className="relative mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
			{item.companyUrl ? (
				<a
					href={item.companyUrl}
					target="_blank"
					rel="noreferrer"
					className="inline-flex items-center gap-1 font-bold text-lime hover:underline"
				>
					{item.company} <ArrowUpRight className="h-4 w-4" />
				</a>
			) : (
				<span className="font-bold text-lime">{item.company}</span>
			)}
			<span className="inline-flex items-center gap-1 text-olive-mist">
				<MapPin className="h-3.5 w-3.5" /> {item.location}
			</span>
		</div>

		{item.description && <p className="relative mt-6 leading-relaxed text-olive-mist">{item.description}</p>}

		{item.highlights && item.highlights.length > 0 && (
			<ul className="relative mt-6 grid gap-3">
				{item.highlights.map((h, i) => (
					<motion.li
						key={h}
						initial={{ opacity: 0, x: -8 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease }}
						className="flex gap-3 text-sm text-paper/90"
					>
						<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/15">
							<Check className="h-3 w-3 text-lime" />
						</span>
						{h}
					</motion.li>
				))}
			</ul>
		)}

		<div className="relative mt-7 flex flex-wrap gap-1.5 border-t border-paper/10 pt-6">
			{item.skills.map((s) => (
				<span key={s} className="rounded-full border border-paper/15 px-2.5 py-1 text-[11px] font-semibold text-paper/80">
					{s}
				</span>
			))}
		</div>
	</div>
);

/* ── Section ────────────────────────────────────────────────────────────── */
type ExperienceProps = { isPreview?: boolean };

export const Experience = ({ isPreview = false }: ExperienceProps) => {
	const items = [...experienceData].sort((a, b) => Number(!!b.isCurrent) - Number(!!a.isCurrent));
	const [active, setActive] = useState(0);
	const { bars, years, pct } = useAxis(items);
	const current = items[active];

	return (
		<section id="experience" className="py-20 md:py-28">
			<div className="container">
				<SectionHead
					as={isPreview ? "h2" : "h1"}
					tag="Career path"
					title="Where I've"
					highlight="worked"
					lead="Full-stack and AI engineering across product companies, agencies and non-profits."
					action={
						isPreview ? (
							<PillLink to="/experience" variant="outline" arrow>
								Full timeline
							</PillLink>
						) : (
							<PillLink to={profile.resume} variant="outline" download>
								Resume (PDF)
							</PillLink>
						)
					}
				/>

				<div className="grid items-start gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
					{/* Role list */}
					<Reveal>
						{/* Year axis */}
						<div className="relative mb-3 ml-14 mr-[3.25rem] hidden h-4 text-[11px] font-semibold text-muted-foreground sm:block">
							{years.map((y) => (
								<span key={y} className="absolute top-0" style={{ left: `${Math.max(pct(y * 12), 0)}%` }}>
									{y}
								</span>
							))}
							<span className="absolute right-0 top-0 text-moss">Now</span>
						</div>

						<ul className="border-b border-border">
							{items.map((item, i) => {
								const on = i === active;
								return (
									<li key={item.id} className="border-t border-border">
										<button
											type="button"
											onMouseEnter={() => setActive(i)}
											onFocus={() => setActive(i)}
											onClick={() => setActive(i)}
											aria-expanded={on}
											className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 py-6 text-left"
										>
											<span
												className={cn(
													"pt-2 text-xs font-bold tabular-nums transition-colors",
													on ? "text-moss" : "text-muted-foreground",
												)}
											>
												{String(i + 1).padStart(2, "0")}
											</span>

											<span className="min-w-0">
												<span
													className={cn(
														"block text-3xl font-extrabold tracking-tight transition-colors duration-300 sm:text-4xl",
														on ? "text-foreground" : "text-foreground/30 group-hover:text-foreground/60",
													)}
												>
													{item.company}
												</span>
												<span className="mt-1 block text-sm font-medium text-muted-foreground">
													{item.role} · {item.period}
												</span>

												{/* Span on the shared axis */}
												<span className="relative mt-4 block h-1.5 rounded-full bg-border/70">
													<motion.span
														className={cn(
															"absolute inset-y-0 rounded-full transition-colors duration-300",
															on ? "bg-moss" : "bg-leaf/40",
														)}
														initial={{ width: 0 }}
														whileInView={{ width: `${bars[i].width}%` }}
														viewport={{ once: true }}
														transition={{ duration: 1, delay: 0.2 + i * 0.1, ease }}
														style={{ left: `${bars[i].left}%` }}
													/>
												</span>
											</span>

											<span
												className={cn(
													"mt-2 flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300",
													on ? "rotate-45 bg-lime text-ink" : "border border-border text-muted-foreground",
												)}
											>
												{item.isCurrent && !on ? (
													<span className="h-2 w-2 rounded-full bg-moss" />
												) : (
													<ArrowUpRight className="h-4 w-4" />
												)}
											</span>
										</button>

										{/* Mobile: details open inline */}
										<AnimatePresence initial={false}>
											{on && (
												<motion.div
													key="inline"
													initial={{ height: 0, opacity: 0 }}
													animate={{ height: "auto", opacity: 1 }}
													exit={{ height: 0, opacity: 0 }}
													transition={{ duration: 0.4, ease }}
													className="overflow-hidden lg:hidden"
												>
													<div className="pb-6">
														<Detail item={item} index={i} />
													</div>
												</motion.div>
											)}
										</AnimatePresence>
									</li>
								);
							})}
						</ul>
					</Reveal>

					{/* Desktop: sticky detail */}
					<div className="hidden lg:sticky lg:top-28 lg:block">
						<AnimatePresence mode="wait">
							<motion.div
								key={current.id}
								initial={{ opacity: 0, y: 16 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								transition={{ duration: 0.35, ease }}
							>
								<Detail item={current} index={active} />
							</motion.div>
						</AnimatePresence>
					</div>
				</div>
			</div>
		</section>
	);
};
