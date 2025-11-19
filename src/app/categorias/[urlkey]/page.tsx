import type { Metadata } from "next";
import { ProductCard } from "@/components/product/card/product-card";
import { getProductsCategoriesByUrlKey } from "@/services/service-categories";
import { getProducts } from "@/services/service-products";

interface CategoryPageProps {
	params: Promise<{ urlkey: string }>;
}

export async function generateMetadata({
	params,
}: CategoryPageProps): Promise<Metadata> {
	const { urlkey } = await params;

	const res = await getProductsCategoriesByUrlKey(urlkey);

	if (!res.ok)
		return {
			title: "Produto não encontrado",
			description: "Produto não encontrado",
		};

	const text =
		res.data.length <= 0 ? "Produto não encontrado" : res.data[0].text;

	return {
		title: text,
		description: text,
	};
}

export default async function CategoryPage({ params }: CategoryPageProps) {
	const { urlkey } = await params;
	const { data, ok: categoryResponse } =
		await getProductsCategoriesByUrlKey(urlkey);

	if (!categoryResponse || data.length <= 0) {
		return (
			<div className="wrapper my-10 flex justify-center">
				<div className="col contain gap-10">
					<div className="card w-full border shadow-none">
						<h1 className="font-semibold">Produtos não encontrados</h1>
					</div>
				</div>
			</div>
		);
	}

	const { data: products, ok: productResponse } = await getProducts(data[0].id);

	if (!productResponse)
		return (
			<div className="wrapper my-10 flex justify-center">
				<div className="col contain gap-10">
					<div className="card w-full border shadow-none">
						<h1 className="font-semibold">{data[0].text}</h1>
						<h2 className="opacity-50">0 produtos encontrados</h2>
					</div>
					<div className="flex flex-wrap justify-center gap-5 gap-y-10 md:justify-start">
						Produtos não encontrados
					</div>
				</div>
			</div>
		);

	return (
		<div className="wrapper my-10 flex justify-center">
			<div className="col contain gap-10">
				<div className="card w-full border shadow-none">
					<h1 className="font-semibold">{data[0].text}</h1>
					<h2 className="opacity-50">{data.length} produtos encontrados</h2>
				</div>
				<div className="flex flex-wrap justify-center gap-5 gap-y-10 md:justify-start">
					{products.map((item) => (
						<div
							className="max-h-[380px]"
							key={item.ProductId}
						>
							<ProductCard product={item} />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
