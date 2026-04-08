"use client";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr";
import { Sku } from "@/components/SKU/sku";
import { Button } from "@/components/ui/button";
import { FrontendType } from "@/constants/categories-data";
import { buyButtonText, colorMap } from "@/constants/products-data";
import { useAddCartItem } from "@/hooks/mutation/handle-add-to-cart";
import { cn, priceBr } from "@/lib/utils";

interface ProductCardFloatingProps {
	product: Product;
	darkMode?: boolean;
}

const ProductCardFloating = ({
	product,
	darkMode = false,
}: ProductCardFloatingProps) => {
	const { mutate: handleAddToCart, isPending } = useAddCartItem();
	const isPosProduct =
		product.ApiEcommerceFrontEndTypes === FrontendType.POS ||
		product.ApiEcommerceFrontEndTypes === FrontendType.NEW_POS;

	const buttonColor =
		(isPosProduct
			? "bg-course-pos-gradient-secondary"
			: colorMap[product.ApiEcommerceFrontEndTypes]?.color) || null;

	return (
		<div
			className={cn(
				"w-full rounded-2xl p-5 lg:max-w-[22rem]",
				darkMode
					? "border border-slate-700/80 bg-slate-900/80 shadow-[0_24px_65px_-38px_rgba(0,0,0,0.95)]"
					: "border border-slate-200 bg-white shadow-[0_22px_65px_-35px_rgba(15,23,42,0.6)]",
			)}
		>
			{product.Price <= 0 && (
				<div className="col items-center gap-5">
					<p className={cn("text-sm", darkMode ? "text-slate-300" : "text-slate-500")}>
						Acesso imediato
					</p>
					<span className={cn("font-bold text-3xl", darkMode ? "text-slate-100" : "text-slate-900")}>
						GRATIS
					</span>
					<Button
						onClick={() =>
							handleAddToCart({
								URLKey: product.URLKey,
							})
						}
						disabled={isPending}
						className={`w-full text-lg transition-all duration-200 hover:brightness-95 ${buttonColor} text-white`}
					>
						{!isPending && buyButtonText}
						{isPending && <SpinnerGapIcon className="animate-spin" />}
					</Button>
					<Sku SKU={product.SKU} />
				</div>
			)}
			{product.Price > 0 && (
				<div className="col gap-5">
					<p className={cn("text-sm", darkMode ? "text-slate-300" : "text-slate-500")}>
						A partir de <s>{priceBr(product.Price)}</s> por{" "}
						{priceBr(product.SpecialPrice)}
					</p>
					<h4 className={cn("font-bold text-4xl", darkMode ? "text-slate-100" : "text-slate-900")}>
						12x de {priceBr(product.SpecialPrice / 12)}
					</h4>
					<p className={cn("text-sm", darkMode ? "text-slate-300" : "text-slate-500")}>
						sem juros no cartao
					</p>
					<Button
						onClick={() =>
							handleAddToCart({
								URLKey: product.URLKey,
							})
						}
						disabled={isPending}
						className={`w-full text-lg transition-all duration-200 hover:brightness-95 ${buttonColor} text-white`}
					>
						{!isPending && buyButtonText}
						{isPending && <SpinnerGapIcon className="animate-spin" />}
					</Button>

					<Sku SKU={product.SKU} />
				</div>
			)}
		</div>
	);
};

export { ProductCardFloating };
