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
	try {
		const products = await getProducts(category);

		// Se não houver produtos, exibir aviso
		if (!products || products.length === 0) {
			return (
				<div className="flex flex-col items-center justify-center py-12 px-4">
					<div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-8 text-center max-w-md">
						<div className="text-blue-500 mb-4">
							<svg
								className="mx-auto h-12 w-12"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
						</div>
						<h3 className="text-lg font-semibold text-gray-900 mb-2">
							{categoryName ? `${categoryName}` : ""}
						</h3>
						<p className="text-blue-700 font-medium mb-1">
							Em breve teremos produtos disponíveis!
						</p>
						<p className="text-gray-600 text-sm">
							Estamos preparando conteúdos especiais para esta categoria.
						</p>
					</div>
				</div>
			);
		}

		return (
			<ProductCarousel
				categoryName={categoryName}
				categoryUrl={categoryUrlKey}
				itemsPerView={itemsPerView ?? 4}
				products={products}
				background={background}
			/>
		);
	} catch (error) {
		return <ProductListError error={error} />;
	}
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
