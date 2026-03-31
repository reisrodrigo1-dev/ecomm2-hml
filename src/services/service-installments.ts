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
}): Promise<ApiResponse<InstallmentFetch[]>> =>  await api.get(
		`/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${encodeURIComponent(couponName)}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
		{ auth: "session" }
	);

		
	

export { getInstallments };
