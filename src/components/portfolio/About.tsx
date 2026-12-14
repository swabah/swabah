import { motion } from "framer-motion";
import { Section } from "./Section";
import { MapPin } from "lucide-react";
import { PortraitScene } from "./PortraitScene";

const stats = [
	{ value: "20+", label: "Projects Shipped" },
	{ value: "3+", label: "Years Experience" },
	{ value: "AI", label: "First Mindset" },
	{ value: "∞", label: "Curiosity" },
];

export const About = () => (
	<Section
		id="about"
		eyebrow="About Me"
		title="Bridging the gap between engineering and design."
	>
		<div className="pb-20 mt-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: "-100px" }}
				transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
				className="lg:col-span-7 space-y-6"
			>
				<div className="space-y-4">
					<p className="text-xl md:text-2xl text-foreground font-medium leading-relaxed">
						I’m a self-taught Full-Stack & AI Developer who turns ideas into working web products.
					</p>
					<p className="text-base md:text-lg text-muted-foreground leading-relaxed">
						I learned by building and shipping—across full-stack apps, AI chatbots, and startup products. Today I focus on solving real business problems by combining engineering with product thinking, marketing, and SEO.
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-3">
					<div className="inline-flex h-10 items-center rounded-full bg-primary/10 px-4 border border-primary/20">
						<span className="text-sm font-semibold tracking-wide text-primary">
							Technology × AI × Product × Business
						</span>
					</div>
					<div className="flex h-10 items-center justify-center rounded-full bg-white/5 px-4 border border-white/10">
						<MapPin className="mr-2 h-4 w-4 text-primary" />
						<span className="text-sm font-semibold">Kozhikode, Kerala</span>
					</div>
					<div className="flex h-10 items-center justify-center rounded-full bg-white/5 px-4 border border-white/10">
						<span className="relative flex h-2 w-2 mr-2">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
							<span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
						</span>
						<span className="text-sm font-semibold">Available for work</span>
					</div>
				</div>

				<div className="pt-6 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-6">
					{stats.map((s) => (
						<div key={s.label}>
							<div className="text-3xl font-bold text-foreground mb-1">
								{s.value}
							</div>
							<div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
								{s.label}
							</div>
						</div>
					))}
				</div>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
				whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
				viewport={{ once: true, margin: "-100px" }}
				transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
				className="lg:col-span-5 relative w-full h-[300px] sm:h-[360px] flex items-center justify-center"
			>
				<PortraitScene />
			</motion.div>
		</div>
	</Section>
);
