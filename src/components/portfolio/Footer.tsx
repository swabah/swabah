import { Link } from "react-router-dom";
import { brochurePdf } from "@/data/brochure";
import { profile, socials } from "@/data/profile";
import { navLinks } from "./Navbar";

export const Footer = () => (
	<footer className="theme-dark relative overflow-hidden border-t border-border bg-background text-foreground">
		<div className="container relative pt-16 pb-10">
			<div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
				<div>
					<Link to="/" className="font-script text-4xl text-lime">
						swabaaa.h
					</Link>
					<p className="mt-4 max-w-xs text-sm text-muted-foreground leading-relaxed">
						{profile.role} from {profile.location}. {profile.tagline}
					</p>
				</div>

				<nav aria-label="Footer">
					<h4 className="text-sm font-semibold text-primary">Explore</h4>
					<ul className="mt-5 grid gap-3">
						{navLinks.map((l) => (
							<li key={l.href}>
								<Link to={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
									{l.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<div>
					<h4 className="text-sm font-semibold text-primary">Social</h4>
					<ul className="mt-5 grid gap-3">
						{socials.map((s) => (
							<li key={s.label}>
								<a
									href={s.href}
									target={s.href.startsWith("http") ? "_blank" : undefined}
									rel="noreferrer"
									className="text-sm text-muted-foreground hover:text-foreground transition-colors"
								>
									{s.label}
								</a>
							</li>
						))}
					</ul>
				</div>

				<div>
					<h4 className="text-sm font-semibold text-primary">Downloads</h4>
					<ul className="mt-5 grid gap-3">
						<li>
							<a href={profile.resume} download className="text-sm text-muted-foreground hover:text-foreground transition-colors">
								Resume (PDF)
							</a>
						</li>
						<li>
							<a href={brochurePdf} download className="text-sm text-muted-foreground hover:text-foreground transition-colors">
								Website packages brochure (PDF)
							</a>
						</li>
					</ul>
				</div>
			</div>

			<p
				aria-hidden
				className="pointer-events-none select-none mt-12 font-script text-[22vw] lg:text-[16rem] leading-[0.8] text-foreground/[0.05] whitespace-nowrap"
			>
				swabaaa.h
			</p>

			<div className="mt-6 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
				<span>
					© {new Date().getFullYear()} {profile.name} · {profile.role} · {profile.website}
				</span>
				<span>Designed and built by hand in {profile.location}</span>
			</div>
		</div>
	</footer>
);
