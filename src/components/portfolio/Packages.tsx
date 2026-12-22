import { motion } from "framer-motion";
import { Check, Clock, LifeBuoy, RefreshCw, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
	addons,
	addonsNote,
	compareRows,
	fitRows,
	paymentTerms,
	steps,
	tiers,
	youProvide,
	type Tier,
} from "@/data/brochure";
import { Reveal, ease } from "./primitives";

const toneCard: Record<Tier["tone"], string> = {
	light: "bg-card text-ink border border-border",
	lime: "bg-lime text-ink",
	olive: "bg-olive text-paper",
};
const toneMuted: Record<Tier["tone"], string> = {
	light: "text-olive-soft",
	lime: "text-olive-soft",
	olive: "text-olive-mist",
};

/** Overview row: five tier cards, brochure "Packages" slide. */
export const TierCards = ({ linkToDetail = true }: { linkToDetail?: boolean }) => (
	<div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-5">
		{tiers.map((t, i) => {
			const body = (
				<>
					<p className={cn("text-xs font-semibold", toneMuted[t.tone])}>{t.no}</p>
					<h3 className="mt-3 text-2xl font-bold">{t.name}</h3>
					<p className={cn("mt-4 text-xs", toneMuted[t.tone])}>{t.priceLabel}</p>
					<p className={cn("text-3xl font-extrabold tracking-tight", t.tone === "olive" && "text-lime")}>
						{t.price}
					</p>
					<p className={cn("mt-2 text-sm", toneMuted[t.tone])}>{t.tagline}</p>
					<p
						className={cn(
							"mt-auto pt-5 text-xs font-medium border-t",
							t.tone === "olive" ? "border-paper/15" : "border-ink/10",
						)}
					>
						{t.summary}
					</p>
				</>
			);
			const cls = cn(
				"group flex h-full flex-col rounded-card p-6 transition-transform duration-300 hover:-translate-y-1",
				toneCard[t.tone],
				i === 4 && "sm:col-span-2 lg:col-span-1",
			);
			return (
				<motion.div
					key={t.id}
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-40px" }}
					transition={{ duration: 0.7, delay: i * 0.08, ease }}
				>
					{linkToDetail ? (
						<a href={`#${t.id}`} className={cls}>
							{body}
						</a>
					) : (
						<Link to={`/packages#${t.id}`} className={cls}>
							{body}
						</Link>
					)}
				</motion.div>
			);
		})}
	</div>
);

const metaIcon = { Delivery: Clock, Revisions: RotateCcw, "Free support": LifeBuoy, Renewal: RefreshCw } as const;

/** One tier: coloured price panel plus feature list, brochure "Package n of 5" slides. */
export const TierDetail = ({ tier, index }: { tier: Tier; index: number }) => {
	const panelTone = tier.tone === "olive" ? "olive" : "lime";
	return (
		<Reveal>
			<article
				id={tier.id}
				className="scroll-mt-28 grid gap-4 lg:grid-cols-[380px_1fr] rounded-card md:rounded-panel bg-card border border-border p-3 md:p-4"
			>
				<div
					className={cn(
						"flex flex-col rounded-[22px] md:rounded-[38px] p-7 md:p-9",
						panelTone === "olive" ? "bg-olive text-paper" : "bg-lime text-ink",
					)}
				>
					<p className={cn("text-xs font-semibold", panelTone === "olive" ? "text-olive-mist" : "text-olive-soft")}>
						Package {index + 1} of {tiers.length} · {tier.tagline}
					</p>
					<h3 className="mt-3 text-4xl font-bold tracking-tight">{tier.name}</h3>
					{tier.priceLabel === "Starting from" && (
						<p className="mt-3 text-xs text-olive-mist">Starting from</p>
					)}
					<p
						className={cn(
							"text-5xl font-extrabold tracking-tight",
							tier.priceLabel === "Starting from" ? "mt-0" : "mt-3",
							panelTone === "olive" && "text-lime",
						)}
					>
						{tier.price}
					</p>
					<p className={cn("mt-4 text-sm leading-relaxed", panelTone === "olive" ? "text-olive-mist" : "text-olive-soft")}>
						{tier.pitch}
					</p>
					<dl
						className={cn(
							"mt-6 lg:mt-auto pt-6 grid gap-2.5 text-sm border-t",
							panelTone === "olive" ? "border-paper/15" : "border-ink/10",
						)}
					>
						{tier.meta.map((m) => {
							const Icon = metaIcon[m.label as keyof typeof metaIcon] ?? Clock;
							return (
								<div key={m.label} className="flex items-start gap-2.5">
									<Icon className="mt-0.5 h-4 w-4 shrink-0 opacity-70" />
									<dt className="font-bold">{m.label}</dt>
									<dd className="ml-auto text-right">{m.value}</dd>
								</div>
							);
						})}
					</dl>
				</div>
				<div className="p-4 md:p-8">
					<h4 className="text-xl font-bold">{tier.includesHeading}</h4>
					<ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
						{tier.features.map((f) => (
							<li key={f} className="flex gap-3 text-[15px] leading-snug text-foreground/85">
								<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-pale">
									<Check className="h-3 w-3 text-moss" strokeWidth={3} />
								</span>
								{f}
							</li>
						))}
					</ul>
				</div>
			</article>
		</Reveal>
	);
};

/** Feature matrix, brochure "Compare at a glance" slide. */
export const CompareTable = () => (
	<Reveal>
		<div className="overflow-x-auto rounded-card border border-border bg-card">
			<table className="w-full min-w-[760px] text-sm">
				<thead>
					<tr className="bg-olive text-paper">
						<th className="px-5 py-4 text-left font-semibold" />
						{tiers.map((t) => (
							<th key={t.id} className="px-5 py-4 text-left font-bold">
								{t.name}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{compareRows.map((r, i) => (
						<tr key={r.label} className={cn("border-t border-border", i === 0 && "bg-lime-pale/60")}>
							<th scope="row" className="px-5 py-3.5 text-left font-bold text-ink">
								{r.label}
							</th>
							{r.values.map((v, j) => (
								<td
									key={j}
									className={cn(
										"px-5 py-3.5",
										i === 0 ? "font-extrabold text-ink" : v === "No" ? "text-muted-foreground/60" : "text-foreground/85",
									)}
								>
									{v}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	</Reveal>
);

/** Who-should-pick-what list, brochure "Find your package" dark slide. */
export const FitList = () => (
	<div className="grid gap-2.5">
		{fitRows.map((r, i) => (
			<Reveal key={r.tier} delay={i * 0.06}>
				<a
					href={`#${r.tier}`}
					className="group flex flex-col gap-3 rounded-2xl bg-card px-5 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-secondary transition-colors"
				>
					<p className="text-[15px] text-foreground/90">{r.who}</p>
					<span className="self-start sm:self-auto shrink-0 rounded-full bg-lime px-4 py-1.5 text-xs font-bold text-ink">
						{r.label}
					</span>
				</a>
			</Reveal>
		))}
	</div>
);

/** Add-on price grid, brochure "Add only what you need" slide. */
export const Addons = () => (
	<>
		<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
			{addons.map((a, i) => (
				<Reveal key={a.name} delay={(i % 4) * 0.05}>
					<div className="h-full rounded-2xl border border-border bg-card px-5 py-4">
						<p className="font-bold text-ink">{a.name}</p>
						<p className="mt-1 text-sm font-semibold text-moss">{a.price}</p>
					</div>
				</Reveal>
			))}
		</div>
		<p className="mt-5 text-sm text-muted-foreground leading-relaxed max-w-4xl">{addonsNote}</p>
	</>
);

/** Four steps plus terms, brochure "How we work" slide. */
export const Process = ({ withTerms = true }: { withTerms?: boolean }) => (
	<>
		<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
			{steps.map((s, i) => (
				<Reveal key={s.title} delay={i * 0.08}>
					<div className="relative h-full rounded-card border border-border bg-card p-6 md:p-7">
						<span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-sm font-extrabold text-ink">
							{i + 1}
						</span>
						<h3 className="mt-5 text-xl font-bold">{s.title}</h3>
						<p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
						{i < steps.length - 1 && (
							<span className="hidden lg:block absolute top-11 -right-3 z-10 h-px w-6 border-t-2 border-dashed border-leaf" />
						)}
					</div>
				</Reveal>
			))}
		</div>
		{withTerms && (
			<div className="mt-3 grid gap-3 md:grid-cols-2">
				<Reveal>
					<div className="h-full rounded-card border-2 border-dashed border-leaf/60 bg-lime-pale p-6 md:p-8">
						<h3 className="text-lg font-bold text-ink">Payment terms</h3>
						<ul className="mt-4 grid gap-2.5 text-sm text-olive-soft">
							{paymentTerms.map((t) => (
								<li key={t} className="flex gap-2.5">
									<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
									{t}
								</li>
							))}
						</ul>
					</div>
				</Reveal>
				<Reveal delay={0.08}>
					<div className="h-full rounded-card border border-border bg-card p-6 md:p-8">
						<h3 className="text-lg font-bold">What you provide</h3>
						<ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
							{youProvide.map((t) => (
								<li key={t} className="flex gap-2.5">
									<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
									{t}
								</li>
							))}
						</ul>
					</div>
				</Reveal>
			</div>
		)}
	</>
);
