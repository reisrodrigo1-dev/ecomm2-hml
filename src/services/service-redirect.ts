"use server";

import { cache } from "react";
import { api } from "@/lib/api";

const getRedirect = cache(
	async () =>
		await api.get<Redirect[]>("/RedirectionUrl/ListRedirections", {
			cacheable: "force-cache",
			revalidate: 18000,
		}),
);

export { getRedirect };
