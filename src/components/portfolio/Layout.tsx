import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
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

export const Layout = ({ children }: { children: ReactNode }) => (
	<div className="min-h-screen bg-background text-foreground flex flex-col">
		<ScrollManager />
		<Navbar />
		<main className="flex-1">{children}</main>
		<Footer />
	</div>
);
