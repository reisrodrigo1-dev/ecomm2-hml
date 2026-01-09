"use client";
import { Badge } from "@/components/ui/badge";
import { priceBr } from "@/lib/utils";
import type { ProductChildren } from "@/types/product-children";

interface ProductPmgOptionsProps {
	children: ProductChildren[];
}

export const ProductPmgOptions = ({ children }: ProductPmgOptionsProps) => {
	const calculateDiscount = (original: number, special: number) => {
		return Math.round(((original - special) / original) * 100);
	};

	return (
		<section className="col gap-5">
			<h2 className="text-center font-extrabold text-3xl text-muted-foreground md:text-start">
				Escolha a melhor opção pra você
			</h2>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				{children.map((option) => {
					const discount = calculateDiscount(option.Price, option.SpecialPrice);

					return (
						<ProductPmgOptionCard
							key={option.ProductChildSku}
							option={option}
							discount={discount}
						/>
					);
				})}
			</div>
		</section>
	);
};

interface ProductPmgOptionCardProps {
	option: ProductChildren;
	discount: number;
}

const ProductPmgOptionCard = ({
	option,
	discount,
}: ProductPmgOptionCardProps) => {
	const outOfStockSkus = ["OAB1F46SEM11TIPCMB", "OAB1F46FDS11TIPCMB"];
	const isOutOfStock = outOfStockSkus.includes(option.ProductChildSku);

	return (
		<div
			className={`flex flex-col gap-2 rounded-lg border-2 border-gray-200 bg-white p-3 transition-all duration-300 ${isOutOfStock ? "opacity-80 grayscale-[0.5] border-red-100 bg-gray-50/50" : "hover:scale-105 hover:border-primary hover:shadow-lg"} dark:border-gray-700 dark:bg-gray-900`}
		>
			<div className="flex items-start justify-between gap-2">
				<div className="flex-1">
					<h3 className="font-bold text-gray-900 text-sm leading-tight dark:text-gray-100">
						{option.Name}
					</h3>
				</div>
				{discount > 0 && (
					<span className="whitespace-nowrap rounded-full bg-red-500 px-2 py-0.5 font-black text-white text-xs shadow-lg">
						-{discount}%
					</span>
				)}
			</div>

			<div className="flex flex-col gap-1">
				{isOutOfStock ? (
					<div className="flex flex-col gap-2 rounded-md bg-red-50 p-2 dark:bg-red-950/20">
						<Badge
							variant="destructive"
							className="w-fit text-[10px] font-bold uppercase"
						>
							TURMA LOTADA
						</Badge>
						<p className="text-[10px] text-red-600 dark:text-red-400 font-medium">
							Vagas esgotadas para esta modalidade.
						</p>
					</div>
				) : (
					<>
						<div className="flex items-center gap-2">
							<span className="text-gray-400 text-xs line-through dark:text-gray-500">
								{priceBr(option.Price)}
							</span>
							<span className="font-black text-2xl text-primary dark:text-blue-400">
								{priceBr(option.SpecialPrice)}
							</span>
						</div>

						<div className="flex items-center gap-1 border-gray-100 border-t pt-1 dark:border-gray-700">
							<div className="text-gray-600 text-xs dark:text-gray-400">
								ou <strong>12x</strong> SEM JUROS
							</div>
							<div className="font-bold text-primary text-sm dark:text-blue-400">
								{priceBr(option.SpecialPrice / 12)}
							</div>
						</div>
					</>
				)}
			</div>
		</div>
	);
};
