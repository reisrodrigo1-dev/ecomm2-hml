import { ProductCarousel } from "./product-carousel";
import { ProductListError } from "@/components/product/errors/product-list-error";
import { getProducts, getSingleProductBySlug } from "@/services/service-products";

interface ProductCarouselRenderProps {
	category: number;
	categoryUrlKey?: string;
	categoryName?: string;
	itemsPerView?: number;
	background?: "bright" | "dark" | "default";
	cardVariant?: "default" | "showcase-layout";
}

const ProductCarouselRender = async ({
	category,
	categoryUrlKey,
	categoryName,
	itemsPerView,
	background = "default",
	cardVariant = "default",
}: ProductCarouselRenderProps) => {
	const res = await getProducts(category);

	if (!res.ok) return <ProductListError error={res.message} />;

	const products =
		cardVariant === "showcase-layout"
			? await Promise.all(
					res.data.map(async (product) => {
						const detail = await getSingleProductBySlug(product.URLKey);

						if (!detail.ok) return product;

						return {
							...product,
							ProductEcommerceAttributes: detail.data.ProductEcommerceAttributes,
							Description: detail.data.Description,
							ShortDescription: detail.data.ShortDescription,
						};
					}),
				)
			: res.data;

	return (
		<ProductCarousel
			categoryName={categoryName}
			categoryUrl={categoryUrlKey}
			itemsPerView={itemsPerView ?? 4}
			products={products}
			background={background}
			cardVariant={cardVariant}
		/>
	);
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
