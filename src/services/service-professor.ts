"use server";
import { cache } from "react";
import { api } from "@/lib/api";

const getProfessorList = async () =>
	await api.get<Professor[]>("/Marketplaces/List", {
		cacheable: "force-cache",
		revalidate: 18000, // 5 Hours
	});

const getProfessorByUrl = cache(
	async ({ url }: { url: string }) =>
		await api.get<Professor>(`/Marketplaces/Teacher?URL=${url}`),
);

export { getProfessorList, getProfessorByUrl };
