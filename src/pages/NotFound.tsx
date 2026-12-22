import { Link, useLocation } from "react-router-dom";
import { PillLink } from "@/components/portfolio/primitives";
import { usePageMeta } from "@/hooks/use-page-meta";

const NotFound = () => {
	const { pathname } = useLocation();
	usePageMeta("Page not found — Ahmed Swabah");

	return (
		<section className="pt-24 pb-20 md:pt-28">
			<div className="container grid gap-4 md:gap-6 lg:grid-cols-[1.3fr_1fr]">
				<div className="rounded-card md:rounded-panel bg-lime p-8 sm:p-14 text-ink">
					<span className="font-script text-3xl">swabaaa.h</span>
					<h1 className="mt-6 text-5xl sm:text-7xl font-bold leading-[1.02] tracking-tight">
						This page got <span className="font-script text-moss">lost</span>.
					</h1>
					<p className="mt-5 max-w-md text-olive-soft">
						Nothing lives at <code className="rounded bg-card px-1.5 py-0.5 text-sm text-ink">{pathname}</code>. Try one of these instead.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<PillLink to="/" variant="primary" arrow>
							Back home
						</PillLink>
						<PillLink to="/projects" variant="light">
							See my work
						</PillLink>
					</div>
				</div>
				<div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-card md:rounded-panel bg-olive">
					<div className="absolute -right-20 -top-10 h-[140%] w-1/2 rotate-[24deg] bg-moss/30" />
					<p className="relative text-[9rem] sm:text-[12rem] font-extrabold leading-none tracking-tighter text-lime">404</p>
					<Link to="/packages" className="absolute bottom-6 left-6 rounded-2xl bg-card px-4 py-2.5 text-xs font-bold text-ink shadow-card">
						Looking for website packages?
					</Link>
				</div>
			</div>
		</section>
	);
};

export default NotFound;
