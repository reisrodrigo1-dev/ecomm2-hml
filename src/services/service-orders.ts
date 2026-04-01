"use server";
import { cache } from "react";
import { api } from "@/lib/api";
import serviceSession from "@/services/service-session";

const getOrderDetail = cache(async () => {
	const session = await serviceSession();

	if (!session)
		throw new Error("Sessão expirada. Por favor, faça login novamente.");

	return await api.get<OrderDetails[]>(
		`/BIPEStore/OrdersHistory?studentId=${session.user.StudentId}`,
		{ auth: "session", cacheable: "force-cache", revalidate: 3600 },
	);
});

export { getOrderDetail };
