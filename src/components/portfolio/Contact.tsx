import { useState } from "react";
import { ArrowUpRight, Check, Copy, Globe, Mail, MessageCircle } from "lucide-react";
import { profile, socials } from "@/data/profile";
import { PillLink, Reveal, Tag } from "./primitives";

type Props = {
	title?: string;
	highlight?: string;
	lead?: string;
};

/** Dark olive closing section, brochure "Let's talk" slide. */
export const Contact = ({
	title = "Let's build",
	highlight = "something great",
	lead = "Hiring for a full-stack or AI role, or need a website, SaaS or AI feature built? Tell me what you're working on.",
}: Props) => {
	const [copied, setCopied] = useState(false);

	const copyEmail = () => {
		navigator.clipboard.writeText(profile.email);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	const cards = [
		{ icon: Globe, label: "Website", value: profile.website, href: `https://${profile.website}` },
		{ icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
		{ icon: MessageCircle, label: "WhatsApp", value: profile.phone, href: profile.whatsapp },
	];

	return (
		<section id="contact" className="theme-dark relative overflow-hidden bg-background text-foreground py-20 md:py-28">
			<div className="absolute -right-32 -top-24 h-[130%] w-[38%] rotate-[24deg] bg-moss/25 pointer-events-none" />
			<div className="container relative">
				<Reveal className="max-w-3xl">
					<div className="flex items-center justify-between gap-4">
						<Tag>Let's talk</Tag>
						<span className="font-script text-2xl text-lime md:hidden">swabaaa.h</span>
					</div>
					<h2 className="mt-6 text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.02] tracking-tight">
						{title} <span className="text-highlight">{highlight}</span>.
					</h2>
					<p className="mt-5 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">{lead}</p>
				</Reveal>

				<div className="mt-10 md:mt-14 grid gap-3 md:grid-cols-3">
					{cards.map(({ icon: Icon, label, value, href }, i) => (
						<Reveal key={label} delay={i * 0.08}>
							<div className="group relative flex items-center gap-4 rounded-card bg-paper text-ink p-5 pr-14 transition-transform hover:-translate-y-1">
								<span
									className={
										i === 1
											? "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-olive text-lime"
											: "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line"
									}
								>
									<Icon className="h-5 w-5" />
								</span>
								<a
									href={href}
									target={href.startsWith("http") ? "_blank" : undefined}
									rel="noreferrer"
									className="min-w-0 after:absolute after:inset-0 after:content-['']"
								>
									<span className="block text-xs text-olive-soft">{label}</span>
									<span className="block truncate font-bold">{value}</span>
								</a>
								{label === "Email" ? (
									<button
										type="button"
										onClick={copyEmail}
										aria-label="Copy email address"
										className="absolute right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full hover:bg-lime-pale transition-colors"
									>
										{copied ? <Check className="h-4 w-4 text-moss" /> : <Copy className="h-4 w-4 text-olive-soft" />}
									</button>
								) : (
									<ArrowUpRight className="absolute right-6 h-4 w-4 text-olive-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
								)}
							</div>
						</Reveal>
					))}
				</div>

				<Reveal delay={0.2} className="mt-8 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex flex-wrap items-center gap-3">
						<PillLink to={profile.whatsapp} variant="lime" arrow>
							Book a free call
						</PillLink>
						<PillLink to="/packages" variant="outline">
							See packages
						</PillLink>
					</div>
					<div className="flex items-center gap-1">
						{socials
							.filter((s) => s.label !== "Email")
							.map(({ href, icon: Icon, label }) => (
								<a
									key={label}
									href={href}
									target="_blank"
									rel="noreferrer"
									aria-label={label}
									className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
								>
									<Icon className="h-5 w-5" />
								</a>
							))}
					</div>
				</Reveal>
			</div>
		</section>
	);
};
