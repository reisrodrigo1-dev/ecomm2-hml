"use server";
import { put } from "@vercel/blob";
import type { BannerId } from "@/constants/banners-data";
import { db, stripeTable } from "@/db";
import { BLOB } from "@/env/server";
import { api } from "@/lib/api";
import type { AdminEditBannerStripe } from "@/lib/validation/admin-form-validation";

const getBanners = async (id: BannerId): Promise<Banner[]> => {
	const response = await api.get<Banner[]>(
		`/Banners/List?bannerCategoryId=${id}`,
		{
			cacheable: "force-cache",
			revalidate: 60 * 15, // 15 min
		},
	);

	return response
		.filter((item) => item.Active)
		.sort((a, b) => a.Order - b.Order);
};

const createStripeBanner = async (
	data: AdminEditBannerStripe,
): Promise<ApiResponse<null | null>> => {
	const formattedName = data.image.name
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replaceAll(" ", "-")
		.toLowerCase()
		.trim();

	const { pathname } = await put(`tripa/${formattedName}`, data.image, {
		addRandomSuffix: true,
		access: "public",
		token: BLOB,
	});

	if (!pathname)
		return {
			data: null,
			message: "Ocorreu um erro ao salvar a nova tripa",
			ok: false,
		};

	const response = await db
		.insert(stripeTable)
		.values({ ...data, imageUrl: pathname });

	if (!response)
		return {
			data: null,
			message: "Ocorreu um erro ao salvar a nova tripa",
			ok: false,
		};

	return {
		data: null,
		message: null,
		ok: true,
	};
};

export { createStripeBanner, getBanners };
