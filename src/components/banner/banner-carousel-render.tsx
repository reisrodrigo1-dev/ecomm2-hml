import { BannerStripe } from "@/components/banner/banner-stripe";
import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";
import { BannerCarousel } from "./banner-carousel";

interface BannerCarouselRenderProps {
	id: BannerId;
	stripe?: boolean;
}

const BannerCarouselRender = async ({
	id,
	stripe = false,
}: BannerCarouselRenderProps) => {
	const bannersRes = await getBanners(id);

	if (!bannersRes.ok) return null;

	const banners = bannersRes.data
		.filter((item) => item.Active)
		.sort((a, b) => a.Order - b.Order);

	return (
		<div>
			<BannerCarousel banners={banners} />
			{stripe && <BannerStripe />}
			{/* {isAccessible.ok && stripe && <BannerStripeModal />} */}
		</div>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
