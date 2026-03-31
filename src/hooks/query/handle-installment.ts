"use client";
import { useQuery } from "@tanstack/react-query";
import { useCartData } from "@/hooks/handle-fetch-cart";
import { getInstallments } from "@/services/service-installments";
import { useCoupon } from "@/store/coupon-store";

const useInstallment = (addressId: string) => {
	const { couponName } = useCoupon();
	const { orderId } = useCartData();

	return useQuery<InstallmentFetch[]>({
		queryKey: ["installments", addressId],
		queryFn: async () => {
			const res = await getInstallments({
				addressId,
				orderId: orderId ?? 0,
				couponName,
			});
			if (!res.ok) throw new Error(res.message);
			return res.data;
		},
		enabled: !!addressId,
	});
};

export { useInstallment };
