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

	useEffect(() => {
		resetCoupon();
	}, [resetCoupon]);

	if (!data || !data.products) return null;

	// Logic pix

	// const discount = isPixSelected
	// 	? DiscountAmount + (pixDiscountPercentage / 100) * total
	// 	: DiscountAmount;

	const total = data.value.total;
	const discount = DiscountAmount;

	return (
		<div className="col gap-4 [&>div]:flex [&>div]:gap-4 [&_div_p]:flex-1 [&_div_p]:text-gray-400">
			{/* <div>
				<h3 className="text-green-600/60 text-xs">
					Pagando no pix você ganha 3% de desconto!
				</h3>
			</div> */}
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
			<Separator />
			<div>
				<p>Total:</p>
				<div className="col items-end">
					<h3>{priceBr(total)}</h3>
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
