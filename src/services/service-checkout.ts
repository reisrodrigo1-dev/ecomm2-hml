"use server";
import { auth } from "@/auth";
import { API_URL } from "@/env/server";
import { api } from "@/lib/api";
import { getAddressId } from "@/services/service-address";

const PAYMENT_BRAIN_TREE_ID = 2;

const paymentService = async ({
	type,
	data,
}: Payment): Promise<ApiResponse<OpenPixResponse>> => {
	if (!data?.OrderId)
		return { ok: false, message: "A OrderId não existe", data: null };

	switch (type) {
		case "free":
			return await checkoutFree({ OrderId: data.OrderId });
		case "pix":
			return await checkoutPix({
				OrderId: data.OrderId,
				Coupon: data?.couponName,
			});
		case "card":
			return await checkoutCreditCard({ ...data });

		default:
			return { ok: false, message: "Erro desconhecido", data: null };
	}
};

const checkoutFree = async ({
	OrderId,
}: {
	OrderId: number | null;
}): Promise<ApiResponse<OpenPixResponse>> =>
	await api.post(
		"/BIPEStore/ProcessPaymentFree",
		{ body: { OrderId } },
		"session",
	);

const checkoutPix = async (
	paymentRequest: PaymentPixRequest,
): Promise<ApiResponse<OpenPixResponse>> => {
	const res = await getAddressId();

	if (!res?.ok) res;

	if (!paymentRequest.OrderId)
		return { ok: false, message: "A OrderId não existe", data: null };

	const payload = JSON.stringify({
		...paymentRequest,
		BillingAddressId: res?.data ?? 0,
		ShippingAddressId: res?.data ?? 0,
		OrderShippingPackage: [],
	});

	return await api.post<OpenPixResponse>(
		`/BIPEStore/ProcessPaymentPix`,
		{ body: payload, "Content-Type": "application/json" },
		"session",
	);
};

const checkoutCreditCard = async (
	data: PaymentCardRequest,
): Promise<ApiResponse<OpenPixResponse>> => {
	const { OrderId, AddressId, Card, couponName } = data;

	return await api.post(
		`/BIPEStore/ProcessPaymentBrainTree`,
		{
			body: {
				OrderId,
				BillingAddressId: Number(AddressId),
				Card: {
					...Card,
					ExpMonth: Card?.expireDate.substring(0, 2),
					ExpYear: `20${Card?.expireDate.substring(3, 5)}`,
					PaymentMethodId: PAYMENT_BRAIN_TREE_ID,
				},
				Coupon: couponName,
				OrderShippingPackage: [],
				ShippingAddressId: Number(AddressId),
			},
		},
		"session",
	);
};

export { checkoutCreditCard, checkoutFree, checkoutPix, paymentService };
