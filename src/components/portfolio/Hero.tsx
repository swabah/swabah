import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import swabahImg from "@/assets/swabah-hero.png";
import { isAIProject, projects } from "@/data/projects";
import { profile, socials as allSocials } from "@/data/profile";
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
	const stage = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();
	const typed = useTypewriter(builds);

	const mx = useMotionValue(0);
	const my = useMotionValue(0);
	const sx = useSpring(mx, { stiffness: 90, damping: 20 });
	const sy = useSpring(my, { stiffness: 90, damping: 20 });
	const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
	const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);

	const onMove = (e: MouseEvent<HTMLDivElement>) => {
		const el = stage.current;
		if (!el || reduce) return;
		const r = el.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		el.style.setProperty("--x", `${px * 100}%`);
		el.style.setProperty("--y", `${py * 100}%`);
		mx.set(px - 0.5);
		my.set(py - 0.5);
	};

	const stats = [
		{ n: projects.length, label: "projects" },
		{ n: projects.filter((p) => p.live).length, label: "live" },
		{ n: projects.filter(isAIProject).length, label: "AI products" },
	];

	return (
		<section id="home" className="pt-20 pb-6 md:pt-24 md:pb-10">
			<div className="container">
				<motion.div
					ref={stage}
					onMouseMove={onMove}
					onMouseLeave={() => (mx.set(0), my.set(0))}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.8 }}
					style={{ ["--x" as string]: "75%", ["--y" as string]: "40%" }}
					className="relative isolate overflow-hidden rounded-card md:rounded-panel bg-olive text-paper"
				>
					{/* Cursor spotlight */}
					<div
						aria-hidden
						className="absolute inset-0 -z-10 [background:radial-gradient(600px_circle_at_var(--x)_var(--y),rgba(221,241,111,0.10),transparent_65%)]"
					/>

					<div className="grid items-center gap-12 px-7 pt-12 pb-10 sm:px-12 sm:pt-16 lg:min-h-[620px] lg:grid-cols-[1.25fr_1fr] lg:gap-8 lg:px-16 lg:py-16">
						{/* Copy */}
						<div>
							<motion.p {...rise(0.1)} className="flex items-center gap-2 text-sm font-medium text-olive-mist">
								<span className="relative flex h-2 w-2">
									<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
									<span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
								</span>
								Available for work
							</motion.p>

							<h1 className="mt-8 text-[clamp(3rem,7.2vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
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
						</div>

						{/* Portrait */}
						<div className="relative mx-auto w-full max-w-[420px] pt-[18%] [perspective:1000px]">
							<motion.div
								style={{ rotateX, rotateY }}
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 1.2, delay: 0.3, ease }}
								className="relative aspect-square"
							>
								<div className="absolute inset-0 rounded-full bg-lime" />
								<div className="absolute inset-x-0 bottom-0 top-[-30%] overflow-hidden rounded-b-full">
									<img
										src={swabahImg}
										alt="Ahmed Swabah"
										className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
									/>
								</div>
							</motion.div>
						</div>
					</div>

					{/* Footer row */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.9 }}
						className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 px-7 py-5 sm:px-12 lg:px-16"
					>
						<p className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-olive-mist">
							{stats.map((s) => (
								<span key={s.label}>
									<span className="font-bold text-lime">{s.n}</span> {s.label}
								</span>
							))}
							<span className="hidden sm:inline">{profile.location}</span>
						</p>
						<div className="-mr-2 flex items-center">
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
						</div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
};
