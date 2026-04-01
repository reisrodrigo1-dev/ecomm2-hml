import { cache } from "react";
import { API_URL } from "@/env/server";
import { responseValidation } from "@/lib/validation/api-validation";
import serviceSession from "@/services/service-session";

type AuthType = "server" | "session" | undefined;
type CacheOptions = "force-cache" | "no-cache" | "default";

// Tipos de resposta
interface ApiSuccess<T> {
	ok: true;
	message: null;
	data: T;
}

interface ApiError {
	ok: false;
	message: string;
	data: null;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

const getToken = cache(async () => {
	const res = await fetch(`${API_URL}/api/login`, {
		method: "POST",
		body: JSON.stringify({
			Email: "lucas.martins@meucurso.com.br",
			Password: "M3ucUrc0@5yEAp1",
		}),
		headers: {
			"Content-Type": "application/json",
		},
	});
	const data = await res.json();
	return data.Token as string;
});

const query = cache(
	async <TResponse = unknown>(
		url: RequestInfo | URL,
		option: {
			cacheable?: CacheOptions;
			auth?: AuthType;
			init?: RequestInit;
			revalidate?: number | false;
			tags?: string[];
		} = { cacheable: "default", revalidate: false },
	): Promise<ApiResponse<TResponse>> => {
		const isAnotherUrl = url.toString().startsWith("http");
		const malformedUrl = !isAnotherUrl && url.toString().charAt(0) !== "/";
		const useableUrl = isAnotherUrl ? url : `${API_URL}${url}`;

		if (malformedUrl) {
			return {
				ok: false,
				message: "URL mal formatada. O caminho deve começar com /",
				data: null,
			};
		}

		const { cacheable, init, auth, revalidate, tags } = option;
		let token: string | null = null;

		try {
			switch (auth) {
				case "session": {
					const session = await serviceSession();
					if (!session) {
						return {
							ok: false,
							message: "Sessão expirada. Por favor, faça login novamente.",
							data: null,
						};
					}
					token = session?.user.Token ?? null;
					break;
				}
				case "server":
					token = await getToken();
					break;
				default:
					token = await getToken();
					break;
			}
		} catch (error) {
			return {
				ok: false,
				message: `Erro ao obter token: ${error instanceof Error ? error.message : "Erro desconhecido"}`,
				data: null,
			};
		}

		try {
			const res = await fetch(useableUrl, {
				...init,
				headers: {
					"Content-Type": "application/json",
					...(token && { Authorization: `Bearer ${token}` }),
					...init?.headers,
				},
				cache: cacheable ?? "default",
				next: {
					...(revalidate !== undefined && { revalidate }),
					...(tags && { tags }),
				},
			});

			return await responseValidation<TResponse>(res);
		} catch (error) {
			return {
				ok: false,
				message: `Erro na requisição: ${error instanceof Error ? error.message : "Erro desconhecido"}`,
				data: null,
			};
		}
	},
);

const makeRequest =
	(method: RequestInit["method"]) =>
	<TResponse = unknown, TBody = Record<string, unknown>>(
		url: RequestInfo | URL,
		options: {
			body?: TBody | null;
			auth?: "session" | "server";
		} = {},
	) =>
		query<TResponse>(url, {
			init: {
				method,
				body: options.body ? JSON.stringify(options.body) : undefined,
			},
			cacheable: "default",
			revalidate: 2,
			auth: options.auth ?? "session",
		});

export const api = {
	get: <TResponse = unknown>(
		url: RequestInfo | URL,
		option: {
			cacheable?: CacheOptions;
			revalidate?: number | false;
			auth?: "server" | "session";
			tags?: string[];
		} = {
			cacheable: "default",
			revalidate: false,
		},
	) =>
		query<TResponse>(url, {
			revalidate: option.revalidate ?? false,
			cacheable: option.cacheable ?? "default",
			auth: option.auth,
			tags: option.tags,
			init: { method: "GET" },
		}),
	post: makeRequest("POST"),
	delete: makeRequest("DELETE"),
	put: makeRequest("PUT"),
	patch: makeRequest("PATCH"),
};

function unwrap<T>(response: ApiResponse<T>, fallback: T): T {
	return response.ok ? response.data : fallback;
}

function unwrapOrThrow<T>(response: ApiResponse<T>): T {
	if (response.ok) return response.data;
	throw new Error(response.message);
}

export { getToken, responseValidation, unwrap, unwrapOrThrow };
