import { BannerCarousel } from "./banner-carousel";
import { BannerStripe } from "@/components/banner/banner-stripe";
import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";

interface BannerCarouselRenderProps {
	id: BannerId;
	stripe?: boolean;
}

const BannerCarouselRender = async ({
	id,
	stripe = false,
}: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);

	return (
		<div>
			<BannerCarousel banners={banners} />
			{stripe && <BannerStripe />}
		</div>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
