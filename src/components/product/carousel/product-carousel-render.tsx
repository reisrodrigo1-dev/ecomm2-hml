import { ProductCarousel } from "./product-carousel";
import { ProductListError } from "@/components/product/errors/product-list-error";
import { getProducts } from "@/services/service-products";

interface ProductCarouselRenderProps {
	category: number;
	categoryUrlKey?: string;
	categoryName?: string;
	itemsPerView?: number;
	background?: "bright" | "dark" | "default";
}

const ProductCarouselRender = async ({
	category,
	categoryUrlKey,
	categoryName,
	itemsPerView,
	background = "default",
}: ProductCarouselRenderProps) => {
	const res = await getProducts(category);

	if (!res.ok) return <ProductListError error={res.message} />;

	return (
		<ProductCarousel
			categoryName={categoryName}
			categoryUrl={categoryUrlKey}
			itemsPerView={itemsPerView ?? 4}
			products={res.data}
			background={background}
		/>
	);
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
