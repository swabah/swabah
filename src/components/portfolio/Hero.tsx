import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import swabahImg from "@/assets/swabah-hero.png";
import { ParticleBackground } from "./ParticleBackground";
import { AnimatedText } from "./AnimatedText";

export const Hero = () => {
	return (
		<section
			id="home"
			className="relative min-h-screen bg-background overflow-hidden flex items-end pt-20"
		>
			<ParticleBackground />
			<div className="container relative z-20 mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-2 items-end gap-8 lg:gap-12 max-w-6xl mx-auto">
					{/* LEFT: Image fading into background */}
					<div className="relative flex justify-center lg:justify-end items-end">
						<div className="relative h-[45vh] sm:h-[55vh] lg:h-[78vh] max-h-[680px] aspect-[3/4] pointer-events-none">
							{/* Fade to background on the right */}
							<div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-r from-transparent to-background z-10" />
							{/* Fade to background on the bottom */}
							<div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent z-10" />
							<img
								src={swabahImg}
								alt="Ahmed Swabah"
								className="w-full h-full object-contain object-bottom grayscale opacity-45 brightness-75 contrast-110"
							/>
						</div>
					</div>

					{/* RIGHT: Content */}
					<div className="flex flex-col items-center lg:items-start text-center lg:text-left pb-12 lg:pb-0 lg:self-center">
						<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground flex flex-wrap items-baseline whitespace-nowrap">
						<AnimatedText text="SWABAH" delay={0.2} byWord={false} />
						<motion.span
							initial={{ opacity: 0, scale: 0 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{
								delay: 1.2,
								duration: 0.8,
								ease: [0.16, 1, 0.3, 1],
							}}
							className="text-primary"
						>
							.
						</motion.span>
					</h1>

					<div className="text-lg md:text-xl text-muted-foreground mb-4 font-medium overflow-hidden">
						<AnimatedText text="Software & AI Engineer" delay={0.5} />
					</div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
						className="flex items-center gap-6"
					>
						<a
							href="https://github.com/Ahmed-Swabah"
							target="_blank"
							rel="noreferrer"
							className="text-muted-foreground hover:text-foreground transition-colors"
						>
							<Github className="w-6 h-6" />
						</a>
						<a
							href="https://linkedin.com/in/Ahmed-Swabah"
							target="_blank"
							rel="noreferrer"
							className="text-muted-foreground hover:text-foreground transition-colors"
						>
							<Linkedin className="w-6 h-6" />
						</a>
						<a
							href="https://twitter.com/Ahmed-Swabah"
							target="_blank"
							rel="noreferrer"
							className="text-muted-foreground hover:text-foreground transition-colors"
						>
							<Twitter className="w-6 h-6" />
						</a>
						<a
							href="mailto:ahmedswabah@example.com"
							className="text-muted-foreground hover:text-foreground transition-colors"
						>
							<Mail className="w-6 h-6" />
						</a>
					</motion.div>
					</div>
				</div>
			</div>
		</section>
	);
};
