"use server";
import { cache } from "react";
import { api } from "@/lib/api";

const getProductsCategoriesByUrlKey = async (urlkey: string) =>
	await api.get<CategoryPage[]>(`/ProductCategories/List?UrlKey=${urlkey}`, {
		cacheable: "force-cache",
		revalidate: 60 * 15, // 15 min
	});

const getCourseInfos = cache(async () => {
	const res = await api.get<Course[]>("/ProductCategories/List", {
		cacheable: "force-cache",
		revalidate: 18000,
	});

	if (!res.ok) return res;

	const parentCategories = res.data.filter(
		(item) =>
			item.active &&
			item.MenuVisible &&
			!!item.UrlKey &&
			!item.parentCategoryId,
	);

	parentCategories.forEach((parent) => {
		parent.ChildCategory = res.data.filter(
			(child) =>
				child.parentCategoryId === parent.id &&
				child.active &&
				child.MenuVisible,
		);
	});

	return {
		...res,
		data: parentCategories,
	};
});

// Não entendi o código, só copiei do antigo ecommerce e implementei
// Talvez tenha que ser feito uma refatoração do lado do bipe para deixar
// Melhor utilizado
const renderChildren = async (parentId: number, categories: Course[]) => {
	return categories.filter((item) => item.parentCategoryId === parentId);
};

export { getCourseInfos, renderChildren, getProductsCategoriesByUrlKey };
