"use client";
import { ProductChildren } from "@/types/product-children";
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
							key={option.ProductId}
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
		<div className="flex flex-col gap-4 p-5 border border-gray-200 rounded-lg transition-all duration-200 hover:border-primary hover:shadow-lg bg-white">
			<div className="flex items-start justify-between gap-3">
				<div className="flex-1">
					<h3 className="font-semibold text-base leading-tight">{option.Name}</h3>
				</div>
				{discount > 0 && (
					<span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
						-{discount}%
					</span>
				)}
			</div>

			<div className="flex flex-col gap-2">
				<div className="flex items-center gap-3">
					<span className="line-through text-muted-foreground text-sm">
						{priceBr(option.Price)}
					</span>
					<span className="text-2xl font-extrabold text-primary">
						{priceBr(option.SpecialPrice)}
					</span>
				</div>
				<div className="text-xs text-muted-foreground">
					ou até <strong>12x</strong> de <span className="font-semibold">{priceBr(option.SpecialPrice / 12)}</span>
				</div>
			</div>

			<Button
				onClick={handleAddToCart}
				disabled={isLoading}
				className="w-full font-semibold"
				variant="default"
			>
				{!isLoading && "Escolher essa opção"}
				{isLoading && <SpinnerGapIcon className="animate-spin" />}
			</Button>
		</div>
	);
};
