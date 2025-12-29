/**
 * Mapeamento de mensagens de erro da API em inglês para português
 */
const apiErrorTranslations: Record<string, string> = {
	// Erros de endereço
	"Main address already exists":
		"Já existe um endereço principal cadastrado.",
	"Main Addresses Already Exists":
		"Já existe um endereço principal cadastrado.",
	"MAIN ADDRESSES ALREADY EXISTS":
		"Já existe um endereço principal cadastrado.",
	"Address already exists": "Este endereço já foi cadastrado.",
	"Address not found": "Endereço não encontrado.",
	"Invalid address": "Endereço inválido.",
	"Invalid postal code": "CEP inválido.",
	"City not found": "Cidade não encontrada.",
	"State not found": "Estado não encontrado.",

	// Erros de autenticação
	Unauthorized: "Sessão expirada. Faça login novamente.",
	"Invalid credentials": "Credenciais inválidas.",
	"Token expired": "Sessão expirada. Faça login novamente.",
	"Access denied": "Acesso negado.",

	// Erros genéricos
	"Internal server error": "Erro interno do servidor. Tente novamente.",
	"Bad request": "Requisição inválida.",
	"Not found": "Recurso não encontrado.",
	"Service unavailable": "Serviço indisponível. Tente novamente mais tarde.",
};

/**
 * Traduz mensagens de erro da API de inglês para português
 * @param errorMessage - Mensagem de erro original (pode vir em inglês)
 * @returns Mensagem traduzida ou a original se não houver tradução
 */
const translateApiError = (errorMessage: string): string => {
	// Verifica correspondência exata (case insensitive)
	const lowerMessage = errorMessage.toLowerCase();

	for (const [englishError, portugueseError] of Object.entries(
		apiErrorTranslations,
	)) {
		if (lowerMessage.includes(englishError.toLowerCase())) {
			return portugueseError;
		}
	}

	// Se a mensagem contém "Request failed", extrai a mensagem interna
	const requestFailedMatch = errorMessage.match(
		/Request failed \[\d+\]:\s*(.+)/,
	);
	if (requestFailedMatch) {
		const innerMessage = requestFailedMatch[1].trim();
		// Tenta traduzir a mensagem interna
		return translateApiError(innerMessage);
	}

	// Se não encontrar tradução, retorna a mensagem original
	return errorMessage;
};

export { translateApiError, apiErrorTranslations };
