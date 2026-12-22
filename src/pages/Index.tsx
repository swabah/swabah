import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Experience } from "@/components/portfolio/Experience";
import { Hero } from "@/components/portfolio/Hero";
import { PackagesPreview } from "@/components/portfolio/PackagesPreview";
import { ProjectsPreview } from "@/components/portfolio/ProjectsPreview";
import { Services } from "@/components/portfolio/Services";
import { Skills } from "@/components/portfolio/Skills";

const Index = () => (
	<>
		<Hero />
		<About />
		<Services />
		<ProjectsPreview />
		<Skills />
		<Experience isPreview />
		<PackagesPreview />
		<Contact />
	</>
);

export default Index;
