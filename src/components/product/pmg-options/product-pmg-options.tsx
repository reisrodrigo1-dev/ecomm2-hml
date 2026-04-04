"use client";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useAddCartItem } from "@/hooks/mutation/handle-add-to-cart";
import { selectPmg } from "@/lib/utils";
import { priceBr } from "@/lib/utils";
import type { ProductChildren } from "@/types/product-children";

interface ProductPmgOptionsProps {
	product: Product;
	children: ProductChildren[];
}

export const ProductPmgOptions = ({ children, product }: ProductPmgOptionsProps) => {
	const { mutate: handleAddToCart, isPending } = useAddCartItem();
	const [lockedSku, setLockedSku] = useState<string | null>(null);
	const isInteractionLocked = isPending || lockedSku !== null;

	const calculateDiscount = (original: number, special: number) => {
		return Math.round(((original - special) / original) * 100);
	};

	const handleSelectOption = (selectedSku: string) => {
		if (isInteractionLocked) return;

		setLockedSku(selectedSku);

		const updatedProduct = selectPmg({
			product,
			selectedSku,
		});

		handleAddToCart({
			childProduct: updatedProduct,
			URLKey: updatedProduct.URLKey,
		}, {
			onError: () => {
				setLockedSku(null);
			},
		});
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
							onSelect={handleSelectOption}
							isPending={isPending && lockedSku === option.ProductChildSku}
							isLocked={isInteractionLocked}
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
	onSelect: (sku: string) => void;
	isPending: boolean;
	isLocked: boolean;
}

const ProductPmgOptionCard = ({
	option,
	discount,
	onSelect,
	isPending,
	isLocked,
}: ProductPmgOptionCardProps) => {
	const outOfStockSkus = ["OAB1F46FDS11TIPCMB"];
	const isOutOfStock = outOfStockSkus.includes(option.ProductChildSku);

	return (
		<button
			type="button"
			onClick={() => onSelect(option.ProductChildSku)}
			disabled={isOutOfStock || isLocked}
			className={`flex flex-col gap-2 rounded-lg border-2 p-3 transition-all duration-300 ${isOutOfStock ? "border-red-100 bg-white dark:border-red-900/30 dark:bg-gray-900/50" : "border-gray-200 bg-white hover:scale-105 hover:border-primary hover:shadow-lg dark:border-gray-700 dark:bg-gray-900"}`}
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
					<div className="flex flex-col gap-2 rounded-md bg-gray-50/50 p-2.5 border border-dashed border-red-200 dark:bg-black/20 dark:border-red-900/40">
						<Badge
							variant="destructive"
							className="w-fit text-[10px] font-bold uppercase text-white bg-red-600 px-2"
						>
							TURMA LOTADA
						</Badge>
						<p className="text-[11px] text-red-700 dark:text-red-400 font-bold leading-tight">
							Vagas esgotadas para esta modalidade.
						</p>
					</div>
				) : (
					<>
						{isPending && (
							<div className="flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-2 py-1.5">
								<SpinnerGapIcon className="animate-spin" />
								<span className="font-semibold text-xs">Adicionando...</span>
							</div>
						)}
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
		</button>
	);
};
