import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import swabahImg from "@/assets/swabah-hero.png";
import { isAIProject, projects } from "@/data/projects";
import { socials as allSocials } from "@/data/profile";
import { ease } from "./primitives";

const socials = allSocials.filter((s) => s.label !== "Instagram");
const builds = ["SaaS platforms", "AI agents", "RAG pipelines", "business websites"];

/* Cycles through phrases with a type-and-erase effect. */
const useTypewriter = (words: string[]) => {
	const reduce = useReducedMotion();
	const [i, setI] = useState(0);
	const [text, setText] = useState(reduce ? words[0] : "");
	const [deleting, setDeleting] = useState(false);

	useEffect(() => {
		if (reduce) return;
		const word = words[i % words.length];
		let t: number | undefined;
		if (!deleting && text === word) t = window.setTimeout(() => setDeleting(true), 1800);
		else if (deleting && text === "") {
			setDeleting(false);
			setI((n) => n + 1);
		} else
			t = window.setTimeout(
				() => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
				deleting ? 30 : 65,
			);
		return () => window.clearTimeout(t);
	}, [text, deleting, i, words, reduce]);

	return text;
};

/* Leans toward the cursor. */
const Magnetic = ({ children }: { children: ReactNode }) => {
	const x = useSpring(0, { stiffness: 250, damping: 18 });
	const y = useSpring(0, { stiffness: 250, damping: 18 });
	const move = (e: MouseEvent<HTMLDivElement>) => {
		const r = e.currentTarget.getBoundingClientRect();
		x.set((e.clientX - r.left - r.width / 2) * 0.25);
		y.set((e.clientY - r.top - r.height / 2) * 0.35);
	};
	return (
		<motion.div style={{ x, y }} onMouseMove={move} onMouseLeave={() => (x.set(0), y.set(0))} className="inline-flex">
			{children}
		</motion.div>
	);
};

const rise = (delay: number) => ({
	initial: { opacity: 0, y: 16 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.9, delay, ease },
});

export const Hero = () => {
	const stage = useRef<HTMLElement>(null);
	const reduce = useReducedMotion();
	const typed = useTypewriter(builds);

	// Cursor drives a soft spotlight and a slight parallax on the portrait.
	const mx = useMotionValue(0);
	const sx = useSpring(mx, { stiffness: 60, damping: 20 });
	const portraitX = useTransform(sx, [-0.5, 0.5], [-14, 14]);

	const onMove = (e: MouseEvent<HTMLElement>) => {
		const el = stage.current;
		if (!el || reduce) return;
		const r = el.getBoundingClientRect();
		el.style.setProperty("--x", `${e.clientX - r.left}px`);
		el.style.setProperty("--y", `${e.clientY - r.top}px`);
		mx.set((e.clientX - r.left) / r.width - 0.5);
	};

	const stats = [
		{ n: projects.length, label: "projects" },
		{ n: projects.filter((p) => p.live).length, label: "live" },
		{ n: projects.filter(isAIProject).length, label: "AI products" },
	];

	return (
		<section
			id="home"
			ref={stage}
			onMouseMove={onMove}
			onMouseLeave={() => mx.set(0)}
			style={{ ["--x" as string]: "70%", ["--y" as string]: "40%" }}
			className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-olive text-paper"
		>
			{/* Cursor spotlight */}
			<div
				aria-hidden
				className="absolute inset-0 -z-10 [background:radial-gradient(700px_circle_at_var(--x)_var(--y),rgba(221,241,111,0.08),transparent_65%)]"
			/>

			<div className="container flex flex-1 flex-col lg:flex-row lg:items-center">
				{/* Copy */}
				<div className="relative z-10 pt-32 pb-10 lg:w-[58%] lg:py-32">
					<motion.p {...rise(0.1)} className="flex items-center gap-2 text-sm font-medium text-olive-mist">
						<span className="relative flex h-2 w-2">
							<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
							<span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
						</span>
						Available for work · Kozhikode, Kerala
					</motion.p>

					<h1 className="mt-8 text-[clamp(3rem,7.6vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
						{[
							<>Full Stack</>,
							<>
								<span className="text-lime">AI</span> Engineer.
							</>,
						].map((line, i) => (
							<span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
								<motion.span
									className="block"
									initial={{ y: "110%" }}
									animate={{ y: 0 }}
									transition={{ duration: 1.1, delay: 0.2 + i * 0.12, ease }}
								>
									{line}
								</motion.span>
							</span>
						))}
					</h1>

					<motion.p {...rise(0.55)} className="mt-7 max-w-md text-lg leading-relaxed text-olive-mist">
						I'm <span className="font-script text-2xl text-lime">Ahmed Swabah</span>. I build{" "}
						<span className="whitespace-nowrap font-semibold text-paper">
							{typed}
							<span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-blink bg-lime" />
						</span>
						<br />
						from the interface to the AI behind it.
					</motion.p>

					<motion.div {...rise(0.7)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
						<Magnetic>
							<Link
								to="/projects"
								className="group inline-flex items-center gap-3 rounded-full bg-lime py-2 pl-6 pr-2 text-sm font-bold text-ink"
							>
								See my work
								<span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:rotate-45">
									<ArrowUpRight className="h-4 w-4" />
								</span>
							</Link>
						</Magnetic>
						<Link
							to="/packages"
							className="group inline-flex items-center gap-1.5 text-sm font-semibold text-paper/80 hover:text-lime transition-colors"
						>
							<span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
								Website packages
							</span>
							<ArrowUpRight className="h-4 w-4" />
						</Link>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.95 }}
						className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-olive-mist"
					>
						{stats.map((s) => (
							<span key={s.label}>
								<span className="font-bold text-lime">{s.n}</span> {s.label}
							</span>
						))}
						<span aria-hidden className="hidden h-4 w-px bg-paper/15 sm:block" />
						<span className="-ml-2 flex items-center">
							{socials.map(({ href, icon: Icon, label }) => (
								<a
									key={label}
									href={href}
									target={href.startsWith("http") ? "_blank" : undefined}
									rel="noreferrer"
									aria-label={label}
									className="flex h-9 w-9 items-center justify-center rounded-full text-olive-mist hover:text-lime transition-colors"
								>
									<Icon className="h-[18px] w-[18px]" />
								</a>
							))}
						</span>
					</motion.div>
				</div>

				{/* Portrait, standing on the bottom edge */}
				<motion.div
					style={{ x: portraitX }}
					initial={{ opacity: 0, y: 60 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.3, delay: 0.25, ease }}
					className="pointer-events-none relative mt-auto flex justify-center lg:absolute lg:bottom-0 lg:right-[4%] lg:mt-0 lg:block"
				>
					<div
						aria-hidden
						className="absolute bottom-0 left-1/2 -z-10 h-[78%] w-[130%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(221,241,111,0.30),rgba(142,168,58,0.12)_55%,transparent)] blur-2xl"
					/>
					<img
						src={swabahImg}
						alt="Ahmed Swabah"
						className="block h-[52svh] w-auto max-w-none select-none object-contain object-bottom lg:h-[86svh] lg:max-h-[900px]"
					/>
				</motion.div>
			</div>

			{/* Soft fade into the page */}
			<div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-olive to-transparent" />
		</section>
	);
};
