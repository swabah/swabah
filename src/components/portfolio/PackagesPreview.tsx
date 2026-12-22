import { Download } from "lucide-react";
import { brochurePdf } from "@/data/brochure";
import { Process, TierCards } from "./Packages";
import { PillLink, Reveal, SectionHead } from "./primitives";

/** Home teaser for the website packages brochure. */
export const PackagesPreview = () => (
	<section id="packages" className="py-20 md:py-28">
		<div className="container">
			<SectionHead
				tag="Website packages"
				title="Five packages,"
				highlight="one clear price"
				end=" each."
				lead="For businesses that need a website, store or web app. Each package includes everything in the one before it, so you can start small and upgrade later."
				action={
					<div className="flex flex-wrap gap-2">
						<PillLink to="/packages" variant="primary" arrow>
							Full brochure
						</PillLink>
						<PillLink to={brochurePdf} variant="outline" download>
							<Download className="h-4 w-4" />
							PDF
						</PillLink>
					</div>
				}
			/>
			<TierCards linkToDetail={false} />

			<Reveal className="mt-16 md:mt-20 mb-8">
				<h3 className="text-2xl md:text-3xl font-bold tracking-tight">
					Four simple <span className="text-highlight">steps</span>.
				</h3>
			</Reveal>
			<Process withTerms={false} />
		</div>
	</section>
);
