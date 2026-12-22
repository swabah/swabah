import { Contact } from "@/components/portfolio/Contact";
import { Education } from "@/components/portfolio/Education";
import { usePageMeta } from "@/hooks/use-page-meta";

const EducationPage = () => {
	usePageMeta("Education — Ahmed Swabah", "Academic and Islamic studies background of Ahmed Swabah.");
	return (
		<>
			<div className="pt-10 md:pt-12">
				<Education />
			</div>
			<Contact />
		</>
	);
};

export default EducationPage;
