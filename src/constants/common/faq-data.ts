import { FrontendType } from "@/constants/categories-data";

interface ProductInfo {
	title: string;
	content: string;
}

const common: ProductInfo[] = [
	{
		title: "### Plataforma BIPE - Área do Aluno",
		content:
			"* Efetivada a pré-matrícula, o aluno terá acesso à [Área do Aluno](https://aluno.meucurso.com.br)",
	},
	{
		title: "### Efetivação da matrícula",
		content: `
 * Efetivada a matrícula, o aluno terá acesso à [Área do Aluno](aluno.meucurso.com.br);
 * O acesso é pelo prazo do curso/rota. Como regra, cada videoaula possui três acessos (o aluno poderá reabrir os acessos com o uso de diamantes adquiridos como bonificação das atividades acadêmicas ou por meio de requerimento no BIPE.);
 * O corpo e o calendário / cronograma poderão sofrer alteração.Turmas presenciais poderão ter aulas online / gravadas na composição da carga horária;
 * O curso pode conter mais de uma rota (por exemplo, a rota auxiliar de correção de provas anteriores);
 * Cada aula poderá ser composta por videoaula (de aproximadamente 30 minutos); material de apoio em texto, questões, arquivos ou outros elementos pedagógicos;
 * Certificado - o aluno deverá ter progressão na rota de estudos superior a 75%. Ao final do curso, o certificado é expedido na forma online;`,
	},
	{
		title: "### Política de pagamento e contratação",
		content: `
* O contrato de prestação de serviço está registrado no 5º Oficial de Registro de Títulos e Documentos Civil de Pessoa Jurídica da Comarca de São Paulo;
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato, aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas no Manual do Aluno e Descritivo do Curso;
* A rota de estudo poderá ser composta pelo curso(aulas e serviços de apoio ao aluno) e/ ou por e-book ou livro digital, ou mesmo livros impressos(conforme descrição do serviço / produto) de cada contratação;
* A emissão da nota fiscal relativa ao curso poderá observar o tempo de prestação de serviço(período de acesso / tempo de curso);
* Havendo a aquisição de livros(físicos ou digitais), o faturamento(emissão da nota) será realizado em uma única vez;
* As regras relativas às políticas de cancelamento, trancamento, desistência ou migração de turmas estão disponíveis no contrato de prestação de serviços, o Manual do Aluno (meucurso.com.br/contratopos);
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato: [Contrato Curso Livre](https://campanhas.meucurso.com.br/contrato-meu-curso.pdf), aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas descritivo do curso;`,
	},
];

const posProductsInfo: ProductInfo[] = [
	{
		title: "### Plataforma BIPE - Área do Aluno",
		content:
			"* Efetivada a pré-matrícula, o aluno terá acesso à [Área do Aluno](https://aluno.meucurso.com.br)",
	},
	{
		title: "### Efetivação da matrícula",
		content: `
 * Efetivada a matrícula, o aluno terá acesso à [Área do Aluno](aluno.meucurso.com.br);
 * O acesso é pelo prazo do curso/rota. Como regra, cada videoaula possui três acessos (o aluno poderá reabrir os acessos com o uso de diamantes adquiridos como bonificação das atividades acadêmicas ou por meio de requerimento no BIPE.);
 * O corpo e o calendário / cronograma poderão sofrer alteração.Turmas presenciais poderão ter aulas online / gravadas na composição da carga horária;
 * O curso pode conter mais de uma rota (por exemplo, a rota auxiliar de correção de provas anteriores);
 * Cada aula poderá ser composta por videoaula (de aproximadamente 30 minutos); material de apoio em texto, questões, arquivos ou outros elementos pedagógicos;
 * Certificado - o aluno deverá ter progressão na rota de estudos superior a 75%. Ao final do curso, o certificado é expedido na forma online;`,
	},
	{
		title: "### Política de pagamento e contratação",
		content: `
* O contrato de prestação de serviço está registrado no 5º Oficial de Registro de Títulos e Documentos Civil de Pessoa Jurídica da Comarca de São Paulo;
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato, aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas no Manual do Aluno e Descritivo do Curso;
* A rota de estudo poderá ser composta pelo curso(aulas e serviços de apoio ao aluno) e/ ou por e-book ou livro digital, ou mesmo livros impressos(conforme descrição do serviço / produto) de cada contratação;
* A emissão da nota fiscal relativa ao curso poderá observar o tempo de prestação de serviço(período de acesso / tempo de curso);
* Havendo a aquisição de livros(físicos ou digitais), o faturamento(emissão da nota) será realizado em uma única vez;
* As regras relativas às políticas de cancelamento, trancamento, desistência ou migração de turmas estão disponíveis no contrato de prestação de serviços, o Manual do Aluno (meucurso.com.br/contratopos);
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato: [Contrato Pós](https://campanhas.meucurso.com.br/contratos/pos.pdf), aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas descritivo do curso;`,
	},
];

const mentoriaFAQ: ProductInfo[] = [
	{
		title: "Como funciona o recurso contra o resultado da 2ª fase OAB?",
		content: `O recurso é interposto diretamente no site da OAB/FGV, no ambiente de acesso restrito do candidato (com o login e senha).\n\nO prazo recursal contra o resultado preliminar do 44º Exame de Ordem é de 12 a 14 de novembro de 2025.\n\nO resultado definitivo (com a análise dos recursos) será publicado em 26/11/2025.`,
	},
	{
		title: "Quais as chances de passar com recurso?",
		content: `As chances de aprovação com recurso dependem muito do motivo da reprovação e da margem recursal.\n\n**a)** Reprovação por eliminação – candidato que, durante a prova, praticou conduta vedada pelo edital – nesses casos, as chances de recurso são baixas, pois é necessário demonstrar que o fato não ocorreu.\n\n**b)** Reprovação por inadequação da peça – candidato reprovado por ter elaborado peça diversa daquela prevista no gabarito – no 44º Exame não há discussão acerca do cabimento das peças e, portanto, as chances de recurso são baixas.\n\n**c)** Reprovação por insuficiência de nota – candidato que não atingiu a nota 6. Nesse caso, importante verificar a margem recursal (itens com correção errada ou notas que não foram atribuídas). A plataforma do MeuCurso faz o cálculo da margem recursal.`,
	},
	{
		title: "Como funciona a mentoria de recursos no MeuCurso?",
		content: `Caso você deseje ter um suporte pessoal na interposição do recurso, é possível contratar uma mentoria (com os professores com vagas disponíveis) para ter a análise da prova e elaboração do recurso.\n\nA mentoria é contratada diretamente no site MeuCurso e, dentro do prazo de interposição, o Professor entra em contato com o aluno (via Whatsapp) para agendamento da sessão ou troca de arquivos (importante manter número do Whatsapp atualizado na Plataforma).`,
	},
	{
		title: "Como funciona a plataforma gratuita de recursos?",
		content: `Acesse a área do aluno (quem não tem cadastro é só CRIAR) e, logo na home, encontrará a seleção da área de 2ª fase.\n\nPreencha o espelho no site (com as notas que você recebeu em cada item). Indique os itens em que a correção não foi justa.\n\nFaça o upload da prova (em único arquivo).\n\nApós enviar, a resposta retornará em até 2 horas, com o cálculo da margem recursal e a minuta do recurso (para ser interposto no site da OAB/FGV).\n\nVocê poderá encontrar a resposta no item "PROVAS" do Menu Principal.\n\nA equipe MeuCurso não pede senha ou acesso à área restrito. O recurso deve ser interposto pelo próprio candidato.`,
	},
	{
		title: "Como faço para ter suporte?",
		content: `Só chamar nossa equipe de suporte pelo Whatsapp [http://meucurso.com.br/suporte](http://meucurso.com.br/suporte)`,
	},
];

const productsInfo: Record<FrontendType, ProductInfo[]> = {
	[FrontendType.POS]: posProductsInfo,
	[FrontendType.OAB]: common,
	[FrontendType.OAB_2]: common,
	[FrontendType.CONT]: common,
	[FrontendType.NEW_POS]: common,
	[FrontendType.PRACT]: common,
	[FrontendType.ASS]: common,
	[FrontendType.VEST]: common,
	[FrontendType.DEFAULT]: common,
};

export { mentoriaFAQ, productsInfo };
