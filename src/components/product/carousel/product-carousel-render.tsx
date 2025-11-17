import { ProductListError } from "@/components/product/errors/product-list-error";
import { getProducts } from "@/services/service-products";
import { ProductCarousel } from "./product-carousel";

interface ProductCarouselRenderProps {
	category: number;
	categoryUrlKey: string;
	categoryName?: string;
	itemsPerView?: number;
}

const ProductCarouselRender = async ({
	category,
	categoryUrlKey,
	categoryName,
	itemsPerView,
}: ProductCarouselRenderProps) => {
	const productsRes = await getProducts(category);

	if (!productsRes.ok) return <ProductListError error={productsRes.message} />;

	return (
		<ProductCarousel
			categoryName={categoryName}
			categoryUrl={categoryUrlKey}
			itemsPerView={itemsPerView ?? 4}
			products={productsRes.data}
		/>
	);
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
