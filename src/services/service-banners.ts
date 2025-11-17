"use server";
import type { BannerId } from "@/constants/banners-data";
import { api } from "@/lib/api";

const getBanners = async (id: BannerId) =>
	await api.get<Banner[]>(`/Banners/List?bannerCategoryId=${id}`, {
		cacheable: "force-cache",
		revalidate: 60 * 15, // 15 min
	});

export { getBanners };
