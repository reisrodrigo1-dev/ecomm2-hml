"use server";
import { API_URL } from "@/env";
import { api } from "@/lib/api";
import { responseValidation } from "@/lib/validation/api-validation";
import { getAddress } from "@/services/service-address";
import { logout } from "@/services/service-auth";
import serviceSession from "@/services/service-session";

const deleteCartItem = async ({
	orderId,
	sku,
}: {
	orderId?: number | null;
	sku: string;
}) => {
	const session = await serviceSession();

	const res = await fetch(
		`${API_URL}/BIPEStore/DeleteFromCart?OrderId=${orderId}&SKU=${sku}`,
		{
			method: "DELETE",
			headers: {
				Authorization: `Bearer ${session?.user.Token}`,
			},
		},
	);

	return responseValidation(res);
};

const addCartItemService = async (item: CartProductRequest) => {
	const session = await serviceSession();

	if (!session)
		throw new Error("Sessão expirada. Por favor, faça login novamente.");

	const res = await fetch(`${API_URL}/BIPEStore/AddToCart`, {
		method: "POST",
		body: JSON.stringify({
			CustomerId: session.user.CustomerId,
			Children: [item],
		}),
		headers: {
			Authorization: `Bearer ${session.user.Token}`,
			"Content-Type": "application/json",
		},
	});

	if (!res.ok) {
		let message: string;
		switch (res.status) {
			case 401:
				message =
					"[401]: Erro ao autenticar a sessão. Por favor, faça login novamente.";
				await logout();
				break;
			default:
				message = await res.text();
				break;
		}

		return {
			ok: false,
			message: `[${res.status}]: ${message}`,
			data: null,
		};
	}

	return { ok: true, message: null, data: await res.json() };
};

const fetchCartItems = async () => {
	const session = await serviceSession();
	const res = await fetch(
		`${API_URL}/BIPEStore/GetLatestOrderEcommerce?CustomerId=${session?.user.CustomerId}`,
		{
			headers: {
				Authorization: `Bearer ${session?.user.Token}`,
				"Content-Type": "application/json",
			},
		},
	);

	return responseValidation<Order>(res);
};

const getInstallments = async ({
	orderId,
	coupon,
}: {
	orderId: number;
	coupon: string;
}) => {
	const address = await getAddress();
	const addressId = address.find(
		(item) => item.StudentAddressId,
	)?.StudentAddressId;

	return await api.get<InstallmentFetch[]>(
		`/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${coupon}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
		{ auth: "session" },
	);
};

export { getInstallments, deleteCartItem, fetchCartItems, addCartItemService };
