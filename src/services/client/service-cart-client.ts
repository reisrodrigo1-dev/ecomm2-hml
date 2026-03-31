"use server";
import { API_URL } from "@/env/server";
import { responseValidationClient } from "@/lib/validation/api-validation-client";

export const fetchCartItems = async ({
	customerId,
	token,
}: {
	customerId?: string;
	token?: string;
}) => {
	const res = await fetch(
		`${API_URL}/BIPEStore/GetLatestOrderEcommerce?CustomerId=${customerId}`,
		{
			headers: {
				Authorization: `Bearer ${token}`,
				"Content-Type": "application/json",
			},
		},
	);

	return responseValidationClient<Order>(res);
};
