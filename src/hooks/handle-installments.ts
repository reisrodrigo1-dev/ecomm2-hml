"use client";
import { useQuery } from "@tanstack/react-query";
import { getInstallments } from "@/services/service-installments";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";

const useInstallment = (addressId: string) => {
	const { couponName } = useCoupon();
	const { orderId } = useCart();

	return useQuery<InstallmentFetch[]>({
		queryKey: ["installments", addressId],
		queryFn: async () =>
			await getInstallments({ addressId, orderId: orderId ?? 0, couponName }),
		enabled: !!addressId,
	});
};

export { useInstallment };
