import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

export const navLinks = [
	{ href: "/#about", label: "About" },
	{ href: "/#services", label: "Services" },
	{ href: "/projects", label: "Work" },
	{ href: "/packages", label: "Packages" },
	{ href: "/experience", label: "Experience" },
	{ href: "/education", label: "Education" },
];

export const Navbar = () => {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const { pathname, hash } = useLocation();

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => setOpen(false), [pathname, hash]);

	useEffect(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);

	// Over the dark full-screen hero, before the bar turns solid.
	const onDark = pathname === "/" && !scrolled && !open;

	const isActive = (href: string) =>
		href.startsWith("/#") ? pathname === "/" && hash === href.slice(1) : pathname.startsWith(href);

	return (
		<header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
			<nav
				className={cn(
					"mx-auto flex h-14 max-w-[1280px] items-center justify-between rounded-full pl-5 pr-2 transition-all duration-300",
					scrolled || open
						? "bg-card/85 backdrop-blur-xl border border-border shadow-card"
						: "bg-transparent border border-transparent",
				)}
			>
				<Link to="/" className={cn("font-script text-2xl leading-none transition-colors", onDark ? "text-lime" : "text-ink")} aria-label={`${profile.name}, home`}>
					swabaaa.h
				</Link>

				<ul className="hidden lg:flex items-center gap-1">
					{navLinks.map((l) => (
						<li key={l.href}>
							<Link
								to={l.href}
								className={cn(
									"rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
									isActive(l.href)
										? "bg-lime-pale text-ink"
										: onDark
											? "text-paper/75 hover:text-lime hover:bg-paper/5"
											: "text-olive-soft hover:text-ink hover:bg-ink/5",
								)}
							>
								{l.label}
							</Link>
						</li>
					))}
				</ul>

				<div className="flex items-center gap-1.5">
					<a
						href={profile.resume}
						download
						className={cn(
							"hidden sm:inline-flex rounded-full px-4 py-2 text-sm font-semibold transition-colors",
							onDark ? "text-paper/75 hover:text-lime hover:bg-paper/5" : "text-olive-soft hover:text-ink hover:bg-ink/5",
						)}
					>
						Resume
					</a>
					<Link
						to="/#contact"
						className={cn(
							"inline-flex rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
							onDark ? "bg-lime text-ink hover:bg-lime/90" : "bg-olive text-lime hover:bg-olive/90",
						)}
					>
						Let's talk
					</Link>
					<button
						type="button"
						onClick={() => setOpen((v) => !v)}
						className={cn(
							"lg:hidden flex h-10 w-10 items-center justify-center rounded-full transition-colors",
							onDark ? "text-paper hover:bg-paper/5" : "text-ink hover:bg-ink/5",
						)}
						aria-label={open ? "Close menu" : "Open menu"}
						aria-expanded={open}
					>
						{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
					</button>
				</div>
			</nav>

			<AnimatePresence>
				{open && (
					<motion.div
						initial={{ opacity: 0, y: -8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.25 }}
						className="lg:hidden mx-auto mt-2 max-w-[1280px] rounded-card border border-border bg-card p-3 shadow-card"
					>
						<ul className="grid">
							{navLinks.map((l) => (
								<li key={l.href}>
									<Link
										to={l.href}
										className="block rounded-2xl px-4 py-3 text-lg font-semibold text-ink hover:bg-lime-pale transition-colors"
									>
										{l.label}
									</Link>
								</li>
							))}
						</ul>
						<div className="mt-2 grid grid-cols-2 gap-2">
							<a
								href={profile.resume}
								download
								className="rounded-full bg-lime-pale px-4 py-3 text-center text-sm font-semibold text-ink"
							>
								Resume
							</a>
							<Link
								to="/#contact"
								className="rounded-full bg-olive px-4 py-3 text-center text-sm font-semibold text-lime"
							>
								Let's talk
							</Link>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</header>
	);
};
