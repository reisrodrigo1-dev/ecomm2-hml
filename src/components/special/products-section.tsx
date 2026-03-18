import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryIds } from "@/constants/categories-data";

const categories = [
	{
		name: "Pós-Graduação",
		urlKey: "Pos-Graduacao-Cursos",
		categoryId: CategoryIds.POS_CURSOS,
	},
	{
		name: "Concursos Públicos",
		urlKey: "Concursos-Publicos",
		categoryId: CategoryIds.CONT,
	},
	{
		name: "Assinatura OAB",
		urlKey: "oab-1-fase-planos-de-assinatura",
		categoryId: CategoryIds.OAB_ASS,
	},
];

const ProductsSection = () => {
	return (
		<div className="wrapper col max-w-7xl items-center gap-12 md:gap-20 px-4 md:p-5 py-12">
			{/* Carousels para cada categoria */}
			<div
				id="produtos"
				className="w-full"
			>
				<h3 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 text-center">
					🎓 Escolha seu Curso e Comece Agora!
				</h3>
			</div>
			{categories.map((cat) => (
				<div
					key={cat.urlKey}
					className="w-full"
				>
					<h2 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 text-center">
						{cat.name}
					</h2>
					<ProductCarouselRender
						categoryUrlKey={cat.urlKey}
						category={cat.categoryId}
					/>
				</div>
			))}
		</div>
	);
};

export { ProductsSection };
