"use client";
import type { ProductChildren } from "@/types/product-children";
import { priceBr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useHandleAddToCart } from "@/hooks/handle-add-to-cart";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr";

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
			<div className="grid gap-4 grid-cols-1 md:grid-cols-2">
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

const ProductPmgOptionCard = ({ option, discount }: ProductPmgOptionCardProps) => {
	const { handleAddToCart, isLoading } = useHandleAddToCart({
		URLKey: option.ProductChildSku,
	});

	return (
		<div className="flex flex-col gap-2 p-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg transition-all duration-300 hover:border-primary hover:shadow-lg hover:scale-105 bg-white dark:bg-gray-900">
			<div className="flex items-start justify-between gap-2">
				<div className="flex-1">
					<h3 className="font-bold text-sm leading-tight text-gray-900 dark:text-gray-100">{option.Name}</h3>
				</div>
				{discount > 0 && (
					<span className="bg-red-500 text-white text-xs font-black px-2 py-0.5 rounded-full whitespace-nowrap shadow-lg">
						-{discount}%
					</span>
				)}
			</div>

			<div className="flex flex-col gap-1">
				<div className="flex items-center gap-2">
					<span className="line-through text-gray-400 dark:text-gray-500 text-xs">
						{priceBr(option.Price)}
					</span>
					<span className="text-2xl font-black text-primary dark:text-blue-400">
						{priceBr(option.SpecialPrice)}
					</span>
				</div>
				
				<div className="border-t border-gray-100 dark:border-gray-700 pt-1 flex items-center gap-1">
					<div className="text-xs text-gray-600 dark:text-gray-400">
						ou <strong>12x</strong> SEM JUROS
					</div>
					<div className="text-sm font-bold text-primary dark:text-blue-400">
						{priceBr(option.SpecialPrice / 12)}
					</div>
				</div>
			</div>
		</div>
	);
};
