"use server";

import type { CategoryIds } from "@/constants/categories-data";
import { API_URL } from "@/env";
import { api, getToken } from "@/lib/api";
import { removeDuplicateProducts } from "@/lib/utils";
import { responseValidation } from "@/lib/validation/api-validation";

import serviceSession from "@/services/service-session";
import { cookies } from "next/headers";
import { cache } from "react";

const getProducts = async (id: CategoryIds) =>
	await api.get<ProductList[]>(
		`/Products/ListEcommerce?CategoryId=${id}`,
		{ cacheable: "force-cache", revalidate: 3600 }, // 1 Hour
	);

const getSingleProductBySlug = cache(async (urlkey: string) => {
	const token = await getToken();

	const res = await fetch(`${API_URL}/Products/IdEcommerce?UrlKey=${urlkey}`, {
		headers: {
			Authorization: `Bearer ${token}`,
			"Content-Type": "application/json",
		},
		next: {
			revalidate: 3600, // 1 Hora
			tags: [`product-${urlkey}`],
		},
	});

	return responseValidation<Product>(res);
});

const getFavouriteProduct = async () => {
	const session = await serviceSession();

	if (!session)
		throw new Error("Sessão expirada. Por favor, faça login novamente.");

	return await api.get(
		`/Products/Favourite?CustomerId=${session.user.CustomerId}`,
		{ auth: "session" },
	);
};

const registerSearch = async ({ search }: { search: string }) => {
	const session = await serviceSession();
	const cookie = await cookies();
	const CookieId = cookie.get("search-cookie-id")?.value;

	if (!CookieId) return;

	await api.post<null, RegisterSearchRequest>(
		"/RegisterSearch",
		{
			CookieId,
			Search: search,
			StudentId: session?.user.StudentId ?? null,
		},
		"server",
	);
};

const getSearchProductList = async ({
	search,
}: { search: string }): Promise<ApiResponse<ProductList[]>> => {
	await registerSearch({ search });

	const res = await api.get<ProductList[]>(
		`/Products/List?Name=${encodeURIComponent(search)}`,
		{
			cacheable: "force-cache",
			revalidate: 3600, // 1 Hour
		},
	);

	if (!res.ok) return res;

	// exclui produtos com id duplicado
	return {
		...res,
		data: [...new Map(res.data.map((item) => [item.ProductId, item])).values()],
	};
};

const getProductsAdvDoFuturo = async ({
	coursesIds,
}: {
	coursesIds: CategoryIds[];
}): Promise<ApiResponse<ProductList[][]>> => {
	const responses = await Promise.all(coursesIds.map((id) => getProducts(id)));

	const error = responses.find((res) => !res.ok);
	if (error) return error;

	const productArrays = responses
	
		.filter((res) => res.ok)
		.map((res) => res.data);

	const uniqueProducts = removeDuplicateProducts(productArrays);

	return {
		ok: true,
		message: null,
		data: uniqueProducts,
	};
};

export {
	registerSearch,
	getProducts,
	getFavouriteProduct,
	getSearchProductList,
	getSingleProductBySlug,
	getProductsAdvDoFuturo,
};
