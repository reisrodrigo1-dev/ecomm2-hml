"use client";
import { useEffect } from "react";
import { Separator } from "../ui/separator";
import { useFetchCart } from "@/hooks/handle-fetch-cart";
import { priceBr } from "@/lib/utils";
import { useCoupon } from "@/store/coupon-store";

interface PaymentCardProps {}

const PaymentDetails = (_props: PaymentCardProps) => {
	const { DiscountAmount, resetCoupon } = useCoupon();

	const { data } = useFetchCart();

	const getHigherRelatedPrice = (product: Product) => {
		const selectedChild = product.Children?.find((item) => item.Selected);

		const priceCandidates = [
			product.Price,
			product.SpecialPrice,
			selectedChild?.Price,
			selectedChild?.SpecialPrice,
		].filter((value): value is number => typeof value === "number" && value > 0);

		if (priceCandidates.length <= 0) return 0;

		return Math.max(...priceCandidates);
	};

	useEffect(() => {
		resetCoupon();
	}, [resetCoupon]);

	if (!data?.products) return null;

	// Logic pix

	// const discount = isPixSelected
	// 	? DiscountAmount + (pixDiscountPercentage / 100) * total
	// 	: DiscountAmount;

	const total = data.value.total;
	const discount = DiscountAmount;
	const orderPrice = data.products
		.filter((item) => !item.Selected)
		.reduce((acc, product) => acc + getHigherRelatedPrice(product), 0);
	const savings = Math.max(0, orderPrice - total);

	return (
		<div className="col gap-4 [&>div]:flex [&>div]:gap-4 [&_div_p]:flex-1 [&_div_p]:text-gray-400">
			{/* <div>
				<h3 className="text-green-600/60 text-xs">
					Pagando no pix você ganha 3% de desconto!
				</h3>
			</div> */}
			<div>
				<p>Preço do Pedido:</p>
				<s className="text-muted-foreground">{priceBr(orderPrice)}</s>
			</div>
			<div>
				<p>Subtotal:</p>
				<h3>{priceBr(data.value.subtotal)}</h3>
				{/* {DiscountAmount <= 0 && !isPixSelected && <h3>{priceBr(subtotal)}</h3>}
				{(DiscountAmount > 0 || isPixSelected) && (
					<s className="text-red-800">{priceBr(subtotal)}</s>
				)} */}
			</div>
			<div>
				<p>Cupom:</p>
				<h3>{priceBr(discount)}</h3>
			</div>
			{savings > 0 && (
				<div className="rounded-md bg-emerald-50 px-2 py-2">
					<p className="font-semibold text-emerald-700">Você economizou:</p>
					<h3 className="font-bold text-emerald-700">{priceBr(savings)}</h3>
				</div>
			)}
			<Separator />
			<div className="rounded-md bg-accent-primary/10 px-2 py-2">
				<p className="font-semibold text-accent-primary">Total:</p>
				<div className="col items-end">
					<h3 className="font-bold text-2xl text-accent-primary">
						{priceBr(total)}
					</h3>
					{total > 0 && (
						<span className="text-right text-muted-foreground text-xs">
							em até{" "}
							<span className="font-semibold">
								12x de {priceBr(total / 12)}
							</span>{" "}
							no cartão de crédito
						</span>
					)}
				</div>
			</div>
		</div>
	);
};

export { type PaymentCardProps, PaymentDetails };
