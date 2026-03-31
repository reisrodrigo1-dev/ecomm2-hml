import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CoursePosCta } from "@/components/courses/course-pos-cta";
import { ProductShowcase } from "@/components/product/product-showcase";
import { BannerId } from "@/constants/banners-data";
import { categoryEnumPOS } from "@/constants/pos/pos-data";

export default function PosGraduacaoCoursePage() {
	return (
		<div className="col bg-course-pos-primary">
			<BannerCarouselRender id={BannerId.POS} />

			<div className="wrapper grow pt-5">
				<section>
					<ProductShowcase
						mapItems={categoryEnumPOS}
						defaultValue={categoryEnumPOS[0].id}
						textColor="text-white"
					/>
				</section>
				<section>
					<CoursePosCta />
				</section>
			</div>
		</div>
	);
}
