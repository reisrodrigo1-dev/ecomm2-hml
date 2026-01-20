import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { API_URL } from "@/env";
import { useCartData } from "@/hooks/handle-fetch-cart";
import { useCoupon } from "@/store/coupon-store";

const useInstallments = (addressId: string) => {
	const { data: session } = useSession();
	const { couponName } = useCoupon();
	const { orderId } = useCartData();

	return useQuery<InstallmentFetch[]>({
		queryKey: ["installments", addressId],
		queryFn: async () => {
			const encoded = encodeURIComponent(couponName);

			const res = await fetch(
				`${API_URL}/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${encoded}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
				{
					headers: {
						Authorization: `Bearer ${session?.user.Token}`,
						"Content-Type": "application/json",
					},
				},
			);

			return await res.json();
		},
		enabled: !!addressId,
	});
};

export { useInstallments };
