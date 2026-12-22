import { Contact } from "@/components/portfolio/Contact";
import { Projects } from "@/components/portfolio/Projects";
import { usePageMeta } from "@/hooks/use-page-meta";

const ProjectsPage = () => {
	usePageMeta(
		"Projects — Ahmed Swabah, Full Stack AI Engineer",
		"SaaS platforms, AI products and client websites built end to end by Ahmed Swabah.",
	);
	return (
		<>
			<Projects />
			<Contact />
		</>
	);
};

export default ProjectsPage;
