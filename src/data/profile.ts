import { Github, Instagram, Linkedin, Mail, Twitter, type LucideIcon } from "lucide-react";

export const profile = {
	name: "Ahmed Swabah",
	role: "Full Stack AI Engineer",
	tagline: "I build production SaaS, AI products and business websites, end to end.",
	location: "Kozhikode, Kerala",
	email: "ahmedswabah.dev@gmail.com",
	phone: "+91 96056 55712",
	whatsapp: "https://wa.me/919605655712",
	website: "swabah.vercel.app",
	resume: "/Ahmed-Swabah-Resume.pdf",
};

export const socials: { label: string; href: string; icon: LucideIcon }[] = [
	{ label: "GitHub", href: "https://github.com/swabah", icon: Github },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/sw-abah/", icon: Linkedin },
	{ label: "X", href: "https://x.com/swabah", icon: Twitter },
	{ label: "Instagram", href: "https://instagram.com/swabah", icon: Instagram },
	{ label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];
