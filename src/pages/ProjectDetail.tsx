import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Github, Lightbulb, Sparkles, User, Zap } from "lucide-react";
import { isAIProject, projects } from "@/data/projects";
import { Contact } from "@/components/portfolio/Contact";
import { PillLink, Reveal, Tag, ease } from "@/components/portfolio/primitives";
import { usePageMeta } from "@/hooks/use-page-meta";
import NotFound from "./NotFound";

const splitFeature = (f: string) => {
	const i = f.indexOf(": ");
	return i > 0 && i < 70 ? { title: f.slice(0, i), text: f.slice(i + 2) } : { title: null, text: f };
};

const ProjectDetail = () => {
	const { slug } = useParams<{ slug: string }>();
	const index = projects.findIndex((p) => p.slug === slug);
	const project = projects[index];

	usePageMeta(
		project ? `${project.name} case study — Ahmed Swabah` : "Project not found — Ahmed Swabah",
		project?.tagline ?? project?.description,
	);

	if (!project || !project.caseStudy) return <NotFound />;

	const cs = project.caseStudy;
	const ai = isAIProject(project);
	const next = projects[(index + 1) % projects.length];
	const prev = projects[(index - 1 + projects.length) % projects.length];
	const stackGroups = [
		{ label: "Frontend", items: cs.techStack.frontend },
		{ label: "Backend", items: cs.techStack.backend },
		{ label: "AI", items: cs.techStack.ai ?? [] },
		{ label: "Tools", items: cs.techStack.tools },
	].filter((g) => g.items.length > 0);

	return (
		<>
			{/* Hero */}
			<section className="pt-20 pb-10 md:pt-24 md:pb-14">
				<div className="container">
					<Link
						to="/projects"
						className="group mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold text-olive-soft hover:bg-ink/5 hover:text-ink"
					>
						<ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
						All projects
					</Link>

					<div className="grid gap-4 md:gap-6 lg:grid-cols-[1.5fr_1fr]">
						<motion.div
							initial={{ opacity: 0, y: 24 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.9, ease }}
							className="rounded-card md:rounded-panel bg-lime p-8 sm:p-12 text-ink"
						>
							<div className="flex flex-wrap gap-2">
								<Tag className="bg-card">Case study</Tag>
								{project.featured && <Tag className="bg-olive text-lime">Featured</Tag>}
								{ai && (
									<Tag className="bg-card gap-1">
										<Sparkles className="h-3 w-3" /> AI
									</Tag>
								)}
							</div>
							<h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight">{project.name}</h1>
							{project.tagline && <p className="mt-4 text-xl font-semibold text-moss">{project.tagline}</p>}
							<p className="mt-4 max-w-2xl text-base md:text-lg text-olive-soft leading-relaxed">{project.description}</p>
							<div className="mt-8 flex flex-wrap gap-3">
								{project.live && (
									<PillLink to={project.live} variant="primary" arrow>
										Visit live site
									</PillLink>
								)}
								{project.github && (
									<PillLink to={project.github} variant="light">
										<Github className="h-4 w-4" />
										Source code
									</PillLink>
								)}
							</div>
						</motion.div>

						<motion.aside
							initial={{ opacity: 0, y: 24 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.9, delay: 0.12, ease }}
							className="relative overflow-hidden rounded-card md:rounded-panel bg-olive p-8 sm:p-10 text-paper"
						>
							<div className="absolute -right-20 -top-10 h-[140%] w-1/2 rotate-[24deg] bg-moss/30" />
							<dl className="relative grid gap-6">
								<div>
									<dt className="flex items-center gap-2 text-xs font-semibold text-olive-mist">
										<User className="h-4 w-4" /> Role
									</dt>
									<dd className="mt-1 text-lg font-bold">{cs.role}</dd>
								</div>
								<div>
									<dt className="flex items-center gap-2 text-xs font-semibold text-olive-mist">
										<Clock className="h-4 w-4" /> Timeline
									</dt>
									<dd className="mt-1 text-lg font-bold">{cs.timeline}</dd>
								</div>
								<div>
									<dt className="text-xs font-semibold text-olive-mist">Stack</dt>
									<dd className="mt-2 flex flex-wrap gap-1.5">
										{project.tech.map((t) => (
											<span key={t} className="rounded-full bg-paper/10 px-2.5 py-1 text-xs font-semibold text-lime">
												{t}
											</span>
										))}
									</dd>
								</div>
							</dl>
						</motion.aside>
					</div>
				</div>
			</section>

			{/* Overview */}
			<section className="py-12 md:py-16">
				<div className="container grid gap-8 lg:grid-cols-[240px_1fr]">
					<Reveal>
						<Tag>Overview</Tag>
					</Reveal>
					<Reveal delay={0.05}>
						<p className="text-xl md:text-2xl font-medium leading-relaxed text-foreground">{cs.overview}</p>
					</Reveal>
				</div>
			</section>

			{/* Problem / Solution */}
			<section className="py-8 md:py-12">
				<div className="container grid gap-4 md:grid-cols-2">
					<Reveal>
						<div className="h-full rounded-card border border-border bg-card p-7 md:p-10">
							<span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink/5">
								<Lightbulb className="h-5 w-5" />
							</span>
							<h2 className="mt-5 text-2xl font-bold">The problem</h2>
							<p className="mt-3 text-muted-foreground leading-relaxed">{cs.problem}</p>
						</div>
					</Reveal>
					<Reveal delay={0.08}>
						<div className="h-full rounded-card bg-olive p-7 md:p-10 text-paper">
							<span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime text-ink">
								<Zap className="h-5 w-5" />
							</span>
							<h2 className="mt-5 text-2xl font-bold">
								The <span className="text-lime">solution</span>
							</h2>
							<p className="mt-3 text-olive-mist leading-relaxed">{cs.solution}</p>
						</div>
					</Reveal>
				</div>
			</section>

			{/* Features */}
			<section className="py-12 md:py-20">
				<div className="container">
					<Reveal className="mb-8">
						<Tag>Features</Tag>
						<h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">
							What it <span className="text-highlight">does</span>.
						</h2>
					</Reveal>
					<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{cs.features.map((f, i) => {
							const { title, text } = splitFeature(f);
							return (
								<Reveal key={f} delay={(i % 3) * 0.06}>
									<div className="h-full rounded-card border border-border bg-card p-6">
										<CheckCircle2 className="h-5 w-5 text-moss" />
										{title && <h3 className="mt-4 font-bold">{title}</h3>}
										<p className="mt-2 text-sm text-muted-foreground leading-relaxed">{text}</p>
									</div>
								</Reveal>
							);
						})}
					</div>
				</div>
			</section>

			{/* Challenges + Stack */}
			<section className="py-12 md:py-20">
				<div className="container grid gap-4 lg:grid-cols-[1.3fr_1fr]">
					<Reveal>
						<div className="h-full rounded-card border border-border bg-card p-7 md:p-10">
							<Tag>Engineering challenges</Tag>
							<ol className="mt-6 grid gap-5">
								{cs.challenges.map((c, i) => (
									<li key={c} className="flex gap-4">
										<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-extrabold text-ink">
											{i + 1}
										</span>
										<p className="pt-1 text-[15px] leading-relaxed text-foreground/85">{c}</p>
									</li>
								))}
							</ol>
						</div>
					</Reveal>
					<Reveal delay={0.08}>
						<div className="h-full rounded-card bg-lime p-7 md:p-10 text-ink">
							<Tag className="bg-card">Tech stack</Tag>
							<div className="mt-6 grid gap-6">
								{stackGroups.map((g) => (
									<div key={g.label}>
										<h3 className="text-sm font-bold">{g.label}</h3>
										<div className="mt-2 flex flex-wrap gap-1.5">
											{g.items.map((t) => (
												<span key={t} className="rounded-full bg-card px-2.5 py-1 text-xs font-semibold">
													{t}
												</span>
											))}
										</div>
									</div>
								))}
							</div>
						</div>
					</Reveal>
				</div>
			</section>

			{/* Results */}
			{cs.results.length > 0 && (
				<section className="py-12 md:py-20">
					<div className="container">
						<Reveal>
							<div className="rounded-card md:rounded-panel bg-olive p-8 md:p-14 text-paper">
								<Tag>Results</Tag>
								<h2 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight">
									What it <span className="text-lime">delivered</span>.
								</h2>
								<ul className="mt-8 grid gap-4 md:grid-cols-2">
									{cs.results.map((r) => (
										<li key={r} className="flex gap-3 rounded-2xl bg-paper/5 p-5">
											<ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-lime" />
											<span className="text-olive-mist leading-relaxed">{r}</span>
										</li>
									))}
								</ul>
							</div>
						</Reveal>
					</div>
				</section>
			)}

			{/* Prev / next */}
			<nav aria-label="More projects" className="pb-20 md:pb-28">
				<div className="container grid gap-3 sm:grid-cols-2">
					<Link
						to={`/projects/${prev.slug}`}
						className="group rounded-card border border-border bg-card p-6 hover:bg-lime-pale transition-colors"
					>
						<span className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
							<ArrowLeft className="h-4 w-4" /> Previous
						</span>
						<span className="mt-2 block text-2xl font-bold">{prev.name}</span>
					</Link>
					<Link
						to={`/projects/${next.slug}`}
						className="group rounded-card bg-olive p-6 text-right text-paper hover:bg-olive/90 transition-colors"
					>
						<span className="inline-flex items-center gap-2 text-xs font-semibold text-olive-mist">
							Next <ArrowRight className="h-4 w-4" />
						</span>
						<span className="mt-2 block text-2xl font-bold text-lime">{next.name}</span>
					</Link>
				</div>
			</nav>

			<Contact />
		</>
	);
};

export default ProjectDetail;
