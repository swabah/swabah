import { Contact } from "@/components/portfolio/Contact";
import { Experience } from "@/components/portfolio/Experience";
import { usePageMeta } from "@/hooks/use-page-meta";

const ExperiencePage = () => {
	usePageMeta(
		"Experience — Ahmed Swabah, Full Stack AI Engineer",
		"Full-stack and AI engineering roles across product companies, agencies and non-profits.",
	);
	return (
		<>
			<div className="pt-10 md:pt-12">
				<Experience />
			</div>
			<Contact />
		</>
	);
};

export default ExperiencePage;
