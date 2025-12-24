"use client";
import { X } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import { productGroup } from "@/constants/products-data";
import { useDeleteCartItem } from "@/hooks/mutation/handle-delete-from-cart";
import { isPmg, priceBr } from "@/lib/utils";

interface CheckoutProductCardProps {
	product: Product;
}

const CheckoutProductCard = ({ product }: CheckoutProductCardProps) => {
	const { SmallImageUrl, Name, SpecialPrice, SKU } = product;
	const { mutate: deleteItem } = useDeleteCartItem();

	const handleDeleteItem = () => deleteItem({ sku: SKU });

	const productPmg =
		isPmg(product) &&
		product.Children.find(
			(item) => item.Selected && item.ProductGroupId !== productGroup.PMG,
		);

	const price = productPmg ? productPmg.SpecialPrice : SpecialPrice;

	return (
		<div className="relative flex w-full max-w-105 flex-col gap-5 overflow-hidden rounded-2xl border border-accent-foreground/10 shadow-lg md:max-w-none md:flex-row">
			<Button
				variant={"ghost"}
				onClick={handleDeleteItem}
				className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full bg-white/80 p-0 hover:bg-white md:static md:hidden"
			>
				<X size={18} />
			</Button>
			<picture className="relative w-full md:max-w-62.5">
				<Image
					fill
					className="object-fill md:object-fill"
					alt={Name}
					src={SmallImageUrl}
				/>
			</picture>
			<div className="flex w-full py-3">
				<div className="col justify-center gap-4 p-4 md:justify-around md:gap-0 md:p-0">
					<div className="col gap-1">
						<h2 className="text-wrap">{Name}</h2>
						{productPmg && (
							<p className="font-semibold text-gray-700 text-xs">
								{productPmg.Name}
							</p>
						)}
					</div>
					<div className="col gap-1">
						<span className="text-accent-primary">
							{price > 0 && priceBr(price)}
							{price <= 0 && "GRÁTIS!"}
						</span>
						{price > 0 && (
							<span className="text-muted-foreground text-xs">
								em até{" "}
								<span className="font-semibold">
									12x de {priceBr(price / 12)}
								</span>{" "}
								no cartão de crédito
							</span>
						)}
					</div>
				</div>
				<div className="hidden flex-1 justify-end p-2 md:flex">
					<Button
						variant={"ghost"}
						onClick={handleDeleteItem}
					>
						<X size={18} />
					</Button>
				</div>
			</div>
		</div>
	);
};

export { CheckoutProductCard, type CheckoutProductCardProps };
