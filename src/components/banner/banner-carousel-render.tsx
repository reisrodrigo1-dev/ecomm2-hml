import { BannerCarousel } from "./banner-carousel";
import { BannerStripe } from "@/components/banner/banner-stripe";
import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";

interface BannerCarouselRenderProps {
	id: BannerId;
}

const BannerCarouselRender = async ({ id }: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);

	return (
		<div>
			<BannerCarousel banners={banners} />
			<BannerStripe />
		</div>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
