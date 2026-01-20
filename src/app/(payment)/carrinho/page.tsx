"use client";
import { useEffect } from "react";
import { CheckoutProductCard } from "@/components/checkout/checkout-product-card";
import { CouponSurprise } from "@/components/coupon/coupon-surprise";
import { Skeleton } from "@/components/ui/skeleton";
import { useCartData } from "@/hooks/handle-fetch-cart";
import { useCoupon } from "@/store/coupon-store";

export default function CarrinhoPage() {
	const { products, isLoading } = useCartData();
	const { resetCoupon, couponName } = useCoupon();

	// biome-ignore lint/correctness/useExhaustiveDependencies: <if coupon in dependencies, the effect gets in loop>
	useEffect(() => {
		if (couponName) resetCoupon();
	}, []);

	return (
		<div className="col relative gap-4 text-primary">
			{products.length <= 0 && "Não há items em seu carrinho."}

			{products.length > 0 && <CouponSurprise />}

			{(products.length < 0 || isLoading) && (
				<Skeleton className="h-38 w-160" />
			)}

			{!isLoading &&
				products.map((product) => (
					<CheckoutProductCard
						product={product}
						key={product.SKU}
					/>
				))}
		</div>
	);
}
