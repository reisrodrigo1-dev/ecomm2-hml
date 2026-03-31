"use server";
import { api } from "@/lib/api";

const getInstallments = async ({
	orderId,
	couponName = "",
	addressId,
}: {
	orderId: number;
	couponName?: string;
	addressId: string;
}): Promise<InstallmentFetch[]> => {
	const encoded = encodeURIComponent(couponName);

	return await api.get(
		`/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${encoded}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
		{ auth: "session" },
	);
};

export { getInstallments };
