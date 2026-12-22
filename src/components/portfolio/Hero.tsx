import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import swabahImg from "@/assets/swabah-hero.webp";
import { ease } from "./primitives";

const builds = ["SaaS platforms", "AI agents", "RAG pipelines", "business websites"];
const longest = builds.reduce((a, b) => (b.length > a.length ? b : a));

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

	return (
		<section
			id="home"
			ref={stage}
			onMouseMove={onMove}
			onMouseLeave={() => mx.set(0)}
			style={{ ["--x" as string]: "70%", ["--y" as string]: "40%" }}
			className="relative isolate flex h-[100svh] min-h-[560px] flex-col overflow-hidden bg-olive text-paper"
		>
			{/* Cursor spotlight */}
			<div
				aria-hidden
				className="absolute inset-0 -z-10 [background:radial-gradient(700px_circle_at_var(--x)_var(--y),rgba(221,241,111,0.08),transparent_65%)]"
			/>

			<div className="container flex min-h-0 flex-1 flex-col items-center text-center">
				{/* Copy: centred; sizes follow the screen's height as well as its width */}
				<div className="relative z-10 flex shrink-0 flex-col items-center pt-[calc(4.5rem+clamp(2rem,7svh,4.5rem))]">
					<h1 className="text-[clamp(2rem,min(5.5vw,6.2svh),4rem)] font-extrabold leading-[1] tracking-[-0.04em]">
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

					<motion.p
						{...rise(0.55)}
						className="mt-[clamp(0.5rem,1.6svh,1rem)] text-[clamp(0.9rem,1.8svh,1.05rem)] leading-relaxed text-olive-mist"
					>
						I'm <span className="font-script text-[1.35em] text-lime">Ahmed Swabah</span>. I build{" "}
						{/* Fixed width (the longest phrase) so the centred line doesn't shift while typing */}
						<span className="inline-grid whitespace-nowrap text-left align-bottom font-semibold text-paper">
							<span aria-hidden className="invisible col-start-1 row-start-1 pr-1">
								{longest}
							</span>
							<span className="col-start-1 row-start-1">
								{typed}
								<span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-blink bg-lime" />
							</span>
						</span>
					</motion.p>

					<motion.div
						{...rise(0.7)}
						className="mt-[clamp(1rem,2.6svh,1.75rem)] flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
					>
						<Magnetic>
							<Link
								to="/projects"
								className="group inline-flex items-center gap-2.5 rounded-full bg-lime py-1.5 pl-5 pr-1.5 text-sm font-bold text-ink"
							>
								See my work
								<span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:rotate-45">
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

				{/* Portrait, centred and standing on the bottom edge; takes what height is left, up to 54% of the screen */}
				<motion.div
					style={{ x: portraitX }}
					initial={{ opacity: 0, y: 60 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.3, delay: 0.25, ease }}
					className="pointer-events-none relative mt-[clamp(0.75rem,2.5svh,1.5rem)] flex min-h-0 w-full flex-1 items-end justify-center"
				>
					<div
						aria-hidden
						className="absolute bottom-0 left-1/2 -z-10 h-[70%] w-[min(760px,120%)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(221,241,111,0.30),rgba(142,168,58,0.12)_55%,transparent)] blur-2xl"
					/>
					<img
						src={swabahImg}
						alt="Ahmed Swabah, Full Stack AI Engineer"
						width={819}
						height={1024}
						{...{ fetchpriority: "high" }}
						decoding="async"
						draggable={false}
						className="block h-full max-h-[54svh] w-auto max-w-full select-none object-contain object-bottom"
					/>
				</motion.div>
			</div>

			{/* Soft fade into the page */}
			<div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-olive to-transparent" />
		</section>
	);
};
