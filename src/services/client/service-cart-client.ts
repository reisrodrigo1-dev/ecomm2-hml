"use server";
import { api } from "@/lib/api";

export const fetchCartItems = async ({ customerId }: { customerId?: string }) =>
	await api.get<Order>(
		`/BIPEStore/GetLatestOrderEcommerce?CustomerId=${customerId}`,
		{ auth: "session", cacheable: "no-cache" },
	);
