import { useQuery } from "@tanstack/react-query";
import { useCartData } from "@/hooks/handle-fetch-cart";
import { api } from "@/lib/api";
import { useCoupon } from "@/store/coupon-store";

const useInstallments = (addressId: string) => {
	const { couponName } = useCoupon();
	const { orderId } = useCartData();

	return useQuery<InstallmentFetch[]>({
		queryKey: ["installments", addressId],
		queryFn: async () => {
			const encoded = encodeURIComponent(couponName);

			const res = await api.get<InstallmentFetch[]>(
				`/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${encoded}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
				{ auth: "session" },
			);

			if (!res.ok) throw new Error(res.message);

			return res.data;
		},
		enabled: !!addressId,
	});
};

export { useInstallments };
