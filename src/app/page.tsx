import type { Metadata } from "next";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Blog } from "@/components/blog/blog";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { GtmTrigger } from "@/components/special/gtm-trigger";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import { PopUp } from "@/components/special/pop-up";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { categoriesHome } from "@/constants/home/home-data";
import { motivesToBuy } from "@/constants/motives-to-buy-data";

export const metadata: Metadata = {
	title: "Início",
};

export default async function Home() {
	return (
		<div className="col w-full items-center justify-center">
			<BannerCarouselRender
				stripe
				id={BannerId.HOME}
			/>

			<div className="contain col items-center justify-center gap-10 py-10">
				<CategoryTabs
					mapItems={categoriesHome}
					defaultValue={categoriesHome[0].id.toString()}
				>
					{({ id, urlkey }) => (
						<ProductCarouselRender
							itemsPerView={4}
							categoryUrlKey={urlkey}
							category={id}
						/>
					)}
				</CategoryTabs>

				<div className="mb-6 text-center">
					<h2 className="mb-2 font-bold text-2xl text-gray-800 sm:text-3xl lg:text-4xl">
						Motivos para aderir
					</h2>
					<p className="text-gray-600 text-sm sm:text-base">
						Veja por que somos a melhor escolha para sua preparação
					</p>
				</div>
				<div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
					{motivesToBuy.map((item) => (
						<MotivesToBuyCard
							title={item.title}
							key={item.title}
							content={item.content}
						/>
					))}
				</div>
				<Blog />
			</div>

			<GtmTrigger
				event={{
					event: "homeView",
					ecommerce: { page_type: "home" },
				}}
			/>
			<PopUp />
		</div>
	);
}
