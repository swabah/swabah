import { motion } from "framer-motion";
import { CheckCircle2, Download, MessageCircle, Smartphone, Zap } from "lucide-react";
import { brochurePdf, contact, tiers } from "@/data/brochure";
import { Contact } from "@/components/portfolio/Contact";
import { Addons, CompareTable, FitList, Process, TierCards, TierDetail } from "@/components/portfolio/Packages";
import { PillLink, SectionHead, ease } from "@/components/portfolio/primitives";
import { usePageMeta } from "@/hooks/use-page-meta";

const promises = [
	{ icon: MessageCircle, title: "You work directly with the developer", text: "No middlemen, quick answers." },
	{ icon: Zap, title: "Built on modern, fast tech", text: "Next.js, TypeScript and PostgreSQL." },
	{ icon: CheckCircle2, title: "Support after launch", text: "With clear yearly renewals." },
];

const PackagesPage = () => {
	usePageMeta(
		"Website Packages & Pricing — Ahmed Swabah",
		"Five clear website packages for any business, from ₹8,000. Fixed prices, fast delivery and long-term support from a Full Stack AI Engineer.",
	);

	return (
		<>
			{/* Cover */}
			<section className="pt-20 pb-10 md:pt-24 md:pb-16">
				<div className="container grid gap-4 md:gap-6 lg:grid-cols-[1.15fr_1fr]">
					<motion.div
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, ease }}
						className="rounded-card md:rounded-panel bg-lime text-ink p-8 sm:p-12 lg:p-16 flex flex-col justify-center lg:min-h-[560px]"
					>
						<span className="font-script text-3xl md:text-4xl">swabaaa.h</span>
						<h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight">
							Websites that <span className="font-script text-moss">grow</span> your business
						</h1>
						<p className="mt-6 max-w-md text-base md:text-lg text-olive-soft">
							Five clear packages for any business, starting at ₹8,000.
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<PillLink to="#packages" variant="light" arrow>
								Let's build yours
							</PillLink>
							<PillLink to={brochurePdf} variant="outline" download className="border-ink/15 text-ink hover:bg-ink/5">
								<Download className="h-4 w-4" />
								Download brochure (PDF)
							</PillLink>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.9, delay: 0.15, ease }}
						className="relative overflow-hidden rounded-card md:rounded-panel bg-olive min-h-[420px] lg:min-h-[560px] p-6 sm:p-10"
					>
						<div className="absolute -right-24 -top-10 h-[140%] w-1/2 rotate-[24deg] bg-moss/40" />
						<div className="absolute right-8 bottom-8 h-20 w-20 rounded-full border-[6px] border-lime" />

						{/* Browser + phone mock, drawn in tokens */}
						<div className="relative mx-auto mt-14 max-w-sm">
							<div className="rounded-2xl bg-paper p-4 shadow-card">
								<div className="flex gap-1.5">
									<span className="h-2 w-2 rounded-full bg-line" />
									<span className="h-2 w-2 rounded-full bg-line" />
									<span className="h-2 w-2 rounded-full bg-line" />
								</div>
								<div className="mt-4 grid grid-cols-[1fr_auto] gap-3">
									<div className="space-y-2">
										<div className="h-3 w-4/5 rounded-full bg-olive" />
										<div className="h-3 w-3/5 rounded-full bg-olive/80" />
										<div className="h-3 w-2/5 rounded-full bg-lime" />
									</div>
									<div className="h-16 w-20 rounded-lg bg-lime-pale" />
								</div>
								<div className="mt-4 grid grid-cols-3 gap-2">
									<div className="h-10 rounded-lg bg-lime-pale" />
									<div className="h-10 rounded-lg bg-lime-pale" />
									<div className="h-10 rounded-lg bg-olive" />
								</div>
							</div>
							<div className="absolute -right-4 top-10 w-24 rounded-[18px] border-[3px] border-olive bg-paper p-2 shadow-card">
								<div className="mx-auto h-1 w-6 rounded-full bg-olive" />
								<div className="mx-auto mt-3 h-9 w-9 rounded-full bg-lime" />
								<div className="mt-3 h-1.5 rounded-full bg-olive/70" />
								<div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-olive/40" />
								<div className="mt-3 h-4 rounded-md bg-olive" />
							</div>
						</div>

						<div className="absolute left-6 top-6 sm:left-10 sm:top-8 flex items-center gap-2.5 rounded-2xl bg-card px-4 py-2.5 shadow-card">
							<Smartphone className="h-4 w-4 text-moss" />
							<span className="text-xs font-bold text-ink">New enquiry from your website</span>
						</div>
						<div className="absolute left-6 bottom-6 sm:left-10 sm:bottom-10 grid gap-2">
							<div className="flex items-center gap-2.5 rounded-2xl bg-card px-4 py-2.5 shadow-card">
								<CheckCircle2 className="h-4 w-4 text-moss" />
								<span className="text-xs font-bold text-ink">Payment received via UPI</span>
							</div>
							<div className="flex items-center gap-2.5 rounded-2xl bg-card px-4 py-2.5 shadow-card">
								<Zap className="h-4 w-4 text-moss" />
								<span className="text-xs font-bold text-ink">90+ PageSpeed · fast on every phone</span>
							</div>
						</div>
					</motion.div>
				</div>

				<div className="container mt-4 md:mt-6 grid gap-3 md:grid-cols-3">
					{promises.map(({ icon: Icon, title, text }) => (
						<div key={title} className="flex items-start gap-3 rounded-card border border-border bg-card p-5">
							<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-olive text-lime">
								<Icon className="h-5 w-5" />
							</span>
							<p className="text-sm leading-snug">
								<span className="block font-bold">{title}</span>
								<span className="text-muted-foreground">{text}</span>
							</p>
						</div>
					))}
				</div>
			</section>

			{/* Overview */}
			<section id="packages" className="scroll-mt-20 py-16 md:py-24">
				<div className="container">
					<SectionHead
						tag="Packages"
						title="Five packages,"
						highlight="one clear price"
						end=" each."
						lead="Each package includes everything in the one before it, so you can start small and upgrade later without rebuilding."
					/>
					<TierCards />
				</div>
			</section>

			{/* Finder (dark) */}
			<section className="theme-dark bg-background text-foreground py-16 md:py-24">
				<div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
					<SectionHead
						tag="Which package fits"
						title="Find your"
						highlight="package"
						lead="Pick the line that sounds like your business. Not sure? Book a free call and I'll recommend one."
						className="lg:sticky lg:top-28 mb-0 md:mb-0"
					/>
					<FitList />
				</div>
			</section>

			{/* Tier details */}
			<section className="py-16 md:py-24">
				<div className="container">
					<SectionHead tag="What's included" title="Every package, in" highlight="detail" />
					<div className="grid gap-4 md:gap-6">
						{tiers.map((t, i) => (
							<TierDetail key={t.id} tier={t} index={i} />
						))}
					</div>
				</div>
			</section>

			{/* Compare */}
			<section className="py-16 md:py-24 bg-card/60 border-y border-border">
				<div className="container">
					<SectionHead tag="Compare" title="Compare at a" highlight="glance" />
					<CompareTable />
				</div>
			</section>

			{/* Add-ons */}
			<section className="py-16 md:py-24">
				<div className="container">
					<SectionHead tag="Add-ons" title="Add only what you" highlight="need" />
					<Addons />
				</div>
			</section>

			{/* Process */}
			<section className="pb-16 md:pb-24">
				<div className="container">
					<SectionHead
						tag="How we work"
						title="Four simple"
						highlight="steps"
						action={
							<PillLink to={contact.whatsapp} variant="primary" arrow>
								Book a free call
							</PillLink>
						}
					/>
					<Process />
				</div>
			</section>

			<Contact
				title="Let's build your"
				highlight="website"
				lead="Tell me about your business. I'll suggest the right package and a clear timeline."
			/>
		</>
	);
};

export default PackagesPage;
