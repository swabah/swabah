import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Fade-and-rise on first scroll into view. */
export const Reveal = ({
	children,
	delay = 0,
	className,
}: {
	children: ReactNode;
	delay?: number;
	className?: string;
}) => (
	<motion.div
		initial={{ opacity: 0, y: 24 }}
		whileInView={{ opacity: 1, y: 0 }}
		viewport={{ once: true, margin: "-60px" }}
		transition={{ duration: 0.8, delay, ease }}
		className={cn("min-w-0", className)}
	>
		{children}
	</motion.div>
);

/** Pill tag, the brochure's top-left slide label. */
export const Tag = ({ children, className }: { children: ReactNode; className?: string }) => (
	<span
		className={cn(
			"inline-flex items-center rounded-full bg-tag text-tag-foreground px-3.5 py-1 text-xs font-semibold",
			className,
		)}
	>
		{children}
	</span>
);

type ButtonVariant = "primary" | "light" | "outline" | "lime";

const buttonStyles: Record<ButtonVariant, string> = {
	primary: "bg-primary text-primary-foreground hover:bg-primary/90",
	lime: "bg-lime text-ink hover:bg-lime/85",
	light: "bg-card text-ink shadow-card hover:bg-paper",
	outline: "border border-foreground/15 text-foreground hover:bg-foreground/5",
};

/** Pill button that renders a router Link for internal paths and an anchor otherwise. */
export const PillLink = ({
	to,
	children,
	variant = "primary",
	arrow = false,
	download,
	className,
}: {
	to: string;
	children: ReactNode;
	variant?: ButtonVariant;
	arrow?: boolean;
	download?: boolean;
	className?: string;
}) => {
	const cls = cn(
		"group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
		buttonStyles[variant],
		className,
	);
	const inner = (
		<>
			{children}
			{arrow && (
				<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
			)}
		</>
	);
	const external = /^(https?:|mailto:|tel:)/.test(to) || download || to.endsWith(".pdf");
	return external ? (
		<a
			href={to}
			className={cls}
			download={download || undefined}
			target={to.startsWith("http") ? "_blank" : undefined}
			rel="noreferrer"
		>
			{inner}
		</a>
	) : (
		<Link to={to} className={cls}>
			{inner}
		</Link>
	);
};

/** Section heading block: pill tag, heading with an optional highlighted tail, optional lead and action. */
export const SectionHead = ({
	tag,
	title,
	highlight,
	end = ".",
	lead,
	action,
	className,
	as: Heading = "h2",
}: {
	/** h1 when the section is the page's main heading. */
	as?: "h1" | "h2";
	tag: string;
	title: string;
	highlight?: string;
	/** Text after the highlight, default "." */
	end?: string;
	lead?: ReactNode;
	action?: ReactNode;
	className?: string;
}) => (
	<Reveal className={cn("mb-10 md:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
		<div className="max-w-2xl">
			<Tag>{tag}</Tag>
			<Heading className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.08] tracking-tight">
				{title}
				{highlight && (
					<>
						{" "}
						<span className="text-highlight">{highlight}</span>
					</>
				)}
				{end}
			</Heading>
			{lead && <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{lead}</p>}
		</div>
		{action && <div className="shrink-0">{action}</div>}
	</Reveal>
);
