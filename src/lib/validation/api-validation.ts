"use server";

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

type ApiResponse<T> = ApiSuccess<T> | ApiError;

const responseValidation = async <T>(
	res: Response,
): Promise<ApiResponse<T>> => {
	const status = res.status;

	const defaultErrorMessages: Record<number, string> = {
		400: "Requisição inválida",
		401: "Não autorizado. Faça login novamente",
		403: "Acesso negado",
		404: "Recurso não encontrado",
		500: "Erro no servidor. Tente novamente mais tarde",
		502: "Servidor indisponível",
		503: "Serviço temporariamente indisponível",
	};

	if (!res.ok) {
		const errMessage = await res.text();

		return {
			ok: false,
			message: `[${status}]: ${errMessage || defaultErrorMessages[status]}`,
			data: null,
		};
	}

	try {
		return {
			ok: true,
			message: null,
			data: (await res.json()) as T,
		};
	} catch {
		return {
			ok: true,
			message: null,
			data: null as T,
		};
	}
};

export { responseValidation };
