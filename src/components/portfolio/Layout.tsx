import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyPageMeta, getPageMeta } from "@/lib/seo";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

/** Scrolls to the hash target after a route change, or to the top when there is none. */
const ScrollManager = () => {
	const { pathname, hash } = useLocation();
	useEffect(() => {
		if (!hash) {
			window.scrollTo({ top: 0 });
			return;
		}
		let tries = 0;
		const tick = () => {
			const el = document.getElementById(decodeURIComponent(hash.slice(1)));
			if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
			else if (tries++ < 20) setTimeout(tick, 50);
		};
		tick();
	}, [pathname, hash]);
	return null;
};

/** Keeps title, description, canonical, social cards and JSON-LD in step with the route. */
const SeoManager = () => {
	const { pathname } = useLocation();
	useEffect(() => applyPageMeta(getPageMeta(pathname)), [pathname]);
	return null;
};

export const Layout = ({ children }: { children: ReactNode }) => (
	<div className="min-h-screen bg-background text-foreground flex flex-col">
		<a
			href="#main"
			className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ink focus:shadow-card"
		>
			Skip to content
		</a>
		<SeoManager />
		<ScrollManager />
		<Navbar />
		<main id="main" tabIndex={-1} className="flex-1 outline-none">
			{children}
		</main>
		<Footer />
	</div>
);
