const responseValidationClient = async <T>(res: Response) => {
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
			ok: res.ok,
			message: `[${status}]: ${errMessage ?? defaultErrorMessages[status]}`,
			data: null,
		};
	}

	try {
		return {
			ok: res.ok,
			message: null,
			data: (await res.json()) as T,
		};
	} catch (e) {
		console.error(e);
		return {
			ok: res.ok,
			message: null,
			data: null,
		};
	}
};

export { responseValidationClient };
