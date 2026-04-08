import type { Metadata } from "next";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CoursePosCta } from "@/components/courses/course-pos-cta";
import { PosFeaturesSection } from "@/components/pos/pos-features-section";
import { PosHeroSection } from "@/components/pos/pos-hero-section";
import { ProductShowcase } from "@/components/product/product-showcase";
import { BannerId } from "@/constants/banners-data";
import { categoryEnumPOS } from "@/constants/pos/pos-data";

export const metadata: Metadata = {
	title: "Pós-Graduação em Direito | MeuCurso",
	description:
		"Pós-graduação jurídica com foco em prática profissional, professores renomados e trilhas flexíveis para acelerar sua carreira na advocacia.",
	keywords: [
		"pós-graduação em direito",
		"pós jurídica online",
		"especialização para advogados",
		"pós em advocacia prática",
		"meucurso pós-graduação",
	],
};

export default function PosGraduacaoCoursePage() {
	return (
		<div className="col bg-course-pos-primary">
			<BannerCarouselRender id={BannerId.POS} />

			<div className="wrapper grow gap-2">
				<PosHeroSection />

				<section id="vitrine-pos">
					<ProductShowcase
						mapItems={categoryEnumPOS}
						defaultValue={categoryEnumPOS[0].id}
						textColor="text-white"
						cardVariant="showcase-layout"
					/>
				</section>

				<PosFeaturesSection />

				<section>
					<CoursePosCta />
				</section>
			</div>
		</div>
	);
}
