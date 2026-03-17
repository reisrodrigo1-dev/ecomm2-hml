import { EspelhoArea } from "../types/espelho";

export const espelhoMCData: EspelhoArea[] = [
	{
		id: "constitucional",
		name: "Constitucional",
		piece: "Inicial - Mandado de Segurança",
		sections: [
			{
				id: "constitucional_peca",
				title: "",
				maxScore: 5.0,
				items: [
					{
						id: "c_p_1",
						description:
							"1. A petição deve ser endereçada ao Juízo Cível da Comarca X ou ao Juízo de Fazenda Pública da Comarca X",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_2",
						description: "2. Impetrante: sociedade empresária Alfa",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_3",
						description:
							"3. Impetrados: Secretário Municipal de Controle de Radioisótopos e de Irradiadores de Energia Cinética do Município Sigma",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_4",
						description:
							"4. A legitimidade ativa de Alfa decorre do fato de ser a titular do direito cuja proteção postula",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_5",
						description:
							"5. A legitimidade passiva do Secretário Municipal, por sua vez, é justificada pelo fato de ser o responsável pela decisão que afronta o direito de Alfa (0,10). O Secretário está vinculado ao Município Alfa (0,10)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "c_p_6",
						description:
							"6. Cabimento do Mandado de Segurança - Há direito líquido e certo (0,10) lastreado em prova pré-constituída (0,10), o que decorre da notificação formal da sociedade empresária Alfa, realizada pelo Secretário Municipal de Controle de Radioisótopos e de Irradiadores de Energia Cinética do Município Sigma (0,10)",
						options: [0.0, 0.1, 0.2, 0.3],
					},
					{
						id: "c_p_7",
						description:
							"Art. 5o, inciso LXIX, da CRFB, ou no Art. 1o, caput, da Lei no 12.016/2009",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_8",
						description:
							"7. Tempestividade: O Mandado de Segurança, ademais, observa o prazo decadencial de 120 (cento e vinte) dias",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_9",
						description: "Art. 23 da Lei nº 12.016/09",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_10",
						description: "8. Lei Municipal inconstitucional",
						options: [0.0, 0.3],
					},
					{
						id: "c_p_11",
						description:
							"9. Lei Municipal inconstitucional - afrontou a  competência legislativa privativa da União para legislar sobre atividades nucleares de qualquer natureza",
						options: [0.0, 0.6],
					},
					{
						id: "c_p_12",
						description:
							"Art. 22, inciso XXIV, da CRFB/88 e/ou art. 22, inciso XII, da CRFB (minerais)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_13",
						description:
							"10. Lei Municipal inconstitucional - altera os balizamentos estabelecidos pela União quando da outorga de permissão para a exploração de uma atividade titularizada por esse ente federativo",
						options: [0.0, 0.6],
					},
					{
						id: "c_p_14",
						description: "Art. 21, inciso XXIII, alínea c, da CRFB/88",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_15",
						description:
							"11. Por afrontar a livre iniciativa no exercício da atividade econômica, à margem do permissivo legal válido",
						options: [0.0, 0.6],
					},
					{
						id: "c_p_16",
						description: "Art. 170, caput ou parágrafo único, da CRFB/88",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_17",
						description:
							"12. O fundamento relevante do direito está expresso nos argumentos de mérito",
						options: [0.0, 0.2],
					},
					{
						id: "c_p_18",
						description:
							"13. Há o risco de ineficácia da medida final se a liminar não for deferida -  é premente a necessidade de concessão de tutela liminar para evitar a lacração da sede, com os prejuízos econômicos decorrentes da paralisação da atividade empresarial e com o risco oferecido pelo não acompanhamento constante e pela consequente não adoção de medidas de conservação dos radioisótopos.",
						options: [0.0, 0.4],
					},
					{
						id: "c_p_19",
						description:
							"14. concessão da medida liminar (0,10), para que Alfa possa continuar a desenvolver as suas atividades sem o cumprimento da Lei Municipal nº XX (0,10), e a autoridade coatora se abstenha de lacrar a sede (0,10)",
						options: [0.0, 0.1, 0.2, 0.3],
					},
					{
						id: "c_p_20",
						description:
							"15. procedência do pedido, com confirmação da concessão da ordem, atribuindo-se caráter definitivo à tutela liminar.",
						options: [0.0, 0.3],
					},
					{
						id: "c_p_21",
						description: "16. Valor da causa",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_22",
						description: "17. Local, data, nome e OAB (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "constitucional_q1",
				title: "Questão 1",
				maxScore: 1.25,
				items: [
					{
						id: "c_q1_a",
						description:
							"A. Não. A criação de distinções entre brasileiros é vedada e/ou é livre a locomoção no território nacional em tempo de paz",
						options: [0.0, 0.55],
					},
					{
						id: "c_q1_b",
						description:
							"Art. 19, inciso III, da CRFB/88 ou Art. 5º, inciso XV, da CRFB/1988",
						options: [0.0, 0.1],
					},
					{
						id: "c_q1_c",
						description:
							"B. Não. É necessária lei dispondo expressamente sobre as condições em que o transporte de mercadorias na cabotagem poderá ser feito pelas embarcações estrangeiras",
						options: [0.0, 0.5],
					},
					{
						id: "c_q1_d",
						description: "Art. 178, parágrafo único, da CRFB/88",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "constitucional_q2",
				title: "Questão 2",
				maxScore: 1.25,
				items: [
					{
						id: "c_q2_a",
						description:
							"A. Não. O cidadão tem legitimidade para ajuizar ação popular visando à anulação de ato lesivo ao patrimônio público",
						options: [0.0, 0.55],
					},
					{
						id: "c_q2_b",
						description: "Art. 5º, inciso LXXIII, da CRFB/88",
						options: [0.0, 0.1],
					},
					{
						id: "c_q2_c",
						description:
							"B. Não. As inelegibilidades devem ser veiculadas em lei complementar",
						options: [0.0, 0.5],
					},
					{
						id: "c_q2_d",
						description: "Art. 14, §9º, da CRFB/88.",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "constitucional_q3",
				title: "Questão 3",
				maxScore: 1.25,
				items: [
					{
						id: "c_q3_a",
						description:
							"A. Não, pois configura prova ilícita, impedindo o seu uso; e/ou o que decorre da violação à intimidade; e/ou da violação ao sigilo de dados",
						options: [0.0, 0.55],
					},
					{
						id: "c_q3_b",
						description:
							"Art. 5º, inciso LVI, da CRFB/88 e/ou Art. 5º, inciso X, da CRFB/88 e/ou Art. 5º, inciso XII, da CRFB/88",
						options: [0.0, 0.1],
					},
					{
						id: "c_q3_c",
						description:
							"B. Não. A movimentação financeira foi recebida no curso do mandato, incidindo a prerrogativa de não fornecer a identidade da pessoa que passou a informação e/ou sigilo da fonte para atividade profissional",
						options: [0.0, 0.5],
					},
					{
						id: "c_q3_d",
						description:
							"Art. 27, § 1º, c/c o Art. 53, § 6º, ambos da CRFB/88 e/ou art. 5º, XIV, da CRFB",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "constitucional_q4",
				title: "Questão 4",
				maxScore: 1.25,
				items: [
					{
						id: "c_q4_a",
						description:
							"A. Sim. A falta de eficácia da Lei nº X não impede que ela seja objeto da Ação Direta de Inconstitucionalidade",
						options: [0.0, 0.5],
					},
					{
						id: "c_q4_b",
						description: "Art. 102, inciso I, alínea a, da CRFB/88",
						options: [0.0, 0.1],
					},
					{
						id: "c_q4_c",
						description:
							"B. Sim. Pode ser formulado o pedido de interpretação conforme a Constituição",
						options: [0.0, 0.55],
					},
					{
						id: "c_q4_d",
						description: "Art. 28, parágrafo único, da Lei nº 9.868/1999",
						options: [0.0, 0.1],
					},
				],
			},
		],
	},
	{
		id: "civil",
		name: "Civil",
		piece: "Inicial - Ação de Interdição",
		sections: [
			{
				id: "civil_peca",
				title: "",
				maxScore: 5.0,
				items: [
					{
						id: "c_p_1",
						description:
							"1. A peça deve ser endereçada para Vara Cível ou Família ou Órfãos, Sucessões e Interditos da Comarca de Aracaju/SE",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_2",
						description:
							"2. Nome e qualificação das partes: Marcelo (autor) e Sandoval (réu)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "c_p_3",
						description:
							"3. Legitimidade de Marcelo diante da incapacidade da mãe de Sandoval de assumir tal responsabilidade (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "c_p_4",
						description: "art. 747, II, CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_5",
						description:
							"4. Sandoval é solteiro e sem filhos (0,20), portanto, o irmão Marcelo possui legitimidade para ajuizamento da ação (0,10).",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "c_p_6",
						description: "art. 1.775, §3º, CC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_7",
						description:
							"5. Destacar que Sandoval não pode exprimir sua vontade (0,30)",
						options: [0.0, 0.3],
					},
					{
						id: "c_p_8",
						description: "art. 1.767, I, CC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_9",
						description:
							"6. Indicar que Sandoval não possui discernimento para prática de quais atos da vida civil (0,30), de acordo o laudo médico que atesta a enfermidade (0,10).",
						options: [0.0, 0.1, 0.3],
					},
					{
						id: "c_p_10",
						description: "art. 749, CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_11",
						description:
							"7. Requerimento de tutela de urgência para decretação da interdição ou curatela e nomeação de curador provisório (0,10) diante da necessidade para para receber o benefício do INSS e do aluguel do inquilino mensalmente (0,20)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "c_p_12",
						description:
							"8. Requisitos da tutela de urgência: probabilidade do direito (0,20) e perigo de dano (0,20)",
						options: [0.0, 0.4],
					},
					{
						id: "c_p_13",
						description:
							"art. 749, parágrafo único, ou do art. 300, ambos do CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_14",
						description:
							"9. Concessão da tutela provisória de urgência para nomeação de Marcelo como curador provisório (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "c_p_15",
						description:
							"10. Decretação da interdição com a nomeação definitiva do curador (0,20) e inscrição da sentença no registro de pessoas naturais (0,10)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "c_p_16",
						description: "art. 755, caput, I e §3º, CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_17",
						description:
							"11. Citação do curatelado ou interditando ou requerido para comparecer em Juízo com a finalidade da entrevista (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "c_p_18",
						description: "art. 751, CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_19",
						description:
							"12. Intimação do Ministério Público para intervir como fiscal da ordem jurídica (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "c_p_20",
						description: "art. 752, §1º, CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_21",
						description:
							"13. Juntada do laudo médico (0,20) e requerimento de provas (0,10)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "c_p_22",
						description: "art. 754, CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_23",
						description:
							"14. Prioridade de tramitação por Sandoval ser portador de doença grave (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "c_p_24",
						description: "art. 1.048, I, CPC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_25",
						description: "15. Juntada da guia de custas (0,20)",
						options: [0.0, 0.1],
					},
					{
						id: "c_p_26",
						description: "16. Valor da causa: R$ ...  (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "c_p_27",
						description: "17. Local, data, nome e OAB (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "civil_q1",
				title: "Questão 1",
				maxScore: 1.25,
				items: [
					{
						id: "c_q1_a",
						description:
							"A. Sim, assiste razão ao Juízo. Isso porque a ação de petição de herança prescreve em dez anos (0,30), contados da abertura da sucessão (0,20).",
						options: [0.0, 0.2, 0.35],
					},
					{
						id: "c_q1_b",
						description: "art. 205, CC (0,10)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "c_q1_c",
						description:
							"B. É possível o reconhecimento da prescrição em sede de julgamento liminar de improcedência (0,50).",
						options: [0.0, 0.5],
					},
					{
						id: "c_q1_d",
						description: "art. 332, §1º, CPC (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "civil_q2",
				title: "Questão 2",
				maxScore: 1.25,
				items: [
					{
						id: "c_q2_a",
						description:
							"A. A transação é válida para a cessão das quotas (0,20), mas não é válida para transferência do terreno.",
						options: [0.0, 0.2],
					},
					{
						id: "c_q2_b",
						description:
							"A transferência do terreno, consiste em transferência dos direitos reais sobre imóveis de valor superior a 30 vezes o maior salário mínimo e exige escritura pública (0,35)",
						options: [0.0, 0.35],
					},
					{
						id: "c_q2_c",
						description: "art. 108, CC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_q2_d",
						description:
							"B. Sim. O documento particular assinado pelo devedor e duas testemunhas é título executivo extrajudicial (0,50)",
						options: [0.0, 0.5],
					},
					{
						id: "c_q2_e",
						description: "art. 784, III, CPC",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "civil_q3",
				title: "Questão 3",
				maxScore: 1.25,
				items: [
					{
						id: "c_q3_a",
						description:
							"A. ) Sim, o pai de Caio, por ter a guarda e o poder familiar, responde objetivamente (0,25) pelos danos causados pelo seu filho absolutamente incapaz (0,20)",
						options: [0.0, 0.2, 0.25],
					},
					{
						id: "c_q3_b",
						description:
							"art. 932, inciso I, (0,10) e no art. 933, ambos do Código Civil (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_q3_c",
						description:
							"B. Sim. Deverá utilizar o chamamento ao processo na fase de contestação (0,50)",
						options: [0.0, 0.5],
					},
					{
						id: "c_q3_d",
						description: "art. 130, III, CPC (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "civil_q4",
				title: "Questão 4",
				maxScore: 1.25,
				items: [
					{
						id: "c_q4_a",
						description:
							"A. Sim. A pretensão de Felipe tem fundamento na vedação de construção de  construção de terraços ou varandas a menos de 1,5 metro do imóvel vizinho (0,20).",
						options: [0.0, 0.2],
					},
					{
						id: "c_q4_b",
						description: "art. 1.301, CC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_q4_c",
						description:
							"O ajuizamento da ação observou o lapso temporal de ano e dia a contar da conclusão da obra para o proprietário exigir o desfazimento da obra irregular (0,25).",
						options: [0.0, 0.25],
					},
					{
						id: "c_q4_d",
						description: "art. 1.302, CC (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "c_q4_e",
						description:
							"B. Não. A ausência de Caio no polo passivo não caracteriza nulidade, pois a hipótese é de litisconsórcio facultativo (0,30), tratando a controvérsia da relação jurídica direta entre Felipe e Antônio (0,20)",
						options: [0.0, 0.2, 0.3],
					},
					{
						id: "c_q4_f",
						description: "art. 113, I, CPC (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
		],
	},
	{
		id: "empresarial",
		name: "Empresarial",
		piece: "Inicial - Ação de Falência",
		sections: [
			{
				id: "empresarial_peca",
				title: "",
				maxScore: 5.0,
				items: [
					{
						id: "e_p_1",
						description:
							"1. A peça deve ser apresentada para ....... Vara Cível de Ponta Grossa/PR",
						options: [0.0, 0.2],
					},
					{
						id: "e_p_2",
						description:
							"2. Nome e qualificação: Assaí, Porecatu & Cia Ltda (Requerente)",
						options: [0.0, 0.2],
					},
					{
						id: "e_p_3",
						description:
							"3. Nome e qualificação: Apiário Pinhão Ltda  (Requerida)",
						options: [0.0, 0.2],
					},
					{
						id: "e_p_4",
						description:
							"4. Legitimidade da Requerente por ser credora de duplicata",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "e_p_5",
						description: "art. 97, IV, da Lei 11.101/05",
						options: [0.0, 0.1, 0.3],
					},
					{
						id: "e_p_6",
						description:
							"5. Competência fixada pelo estabelecimento único da Requerida",
						options: [0.0, 0.1],
					},
					{
						id: "e_p_7",
						description: "art. 3º da Lei 11.101/05",
						options: [0.0, 0.2],
					},
					{
						id: "e_p_8",
						description: "6. Demonstrar que houve abandono de estabelecimento",
						options: [0.0, 0.9],
					},
					{
						id: "e_p_9",
						description: "art. 94, III, f, da Lei 11.101/05",
						options: [0.0, 0.9],
					},
					{
						id: "e_p_10",
						description: "7. Procedência para decretação da falência",
						options: [0.0, 0.3],
					},
					{
						id: "e_p_11",
						description: "8. Citação na pessoa do administrador",
						options: [0.0, 0.3],
					},
					{
						id: "e_p_12",
						description: "9. Produção de todos os meios de prova cabiveis",
						options: [0.0, 0.1],
					},
					{
						id: "e_p_13",
						description: "10. Juntada da duplicata",
						options: [0.0, 0.1],
					},
					{
						id: "e_p_14",
						description:
							"11. Juntada da certidão de regularidade na Junta Comercial",
						options: [0.0, 0.2],
					},
					{
						id: "e_p_15",
						description: "12. Juntada do comprovante de entrega da mercadoria",
						options: [0.0, 0.1],
					},
					{
						id: "e_p_16",
						description:
							"13. Juntada do vídeo que comprova o abandono do estabelecimento",
						options: [0.0, 0.2],
					},
					{
						id: "e_p_17",
						description: "14. juntada da certidão do Serasa",
						options: [0.0, 0.1],
					},
					{
						id: "e_p_18",
						description: "15. Valor da causa: R$ 25.000,00 (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "e_p_19",
						description: "16. Local, data, nome e OAB (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "empresarial_q1",
				title: "Questão 1",
				maxScore: 1.25,
				items: [
					{
						id: "e_q1_a",
						description:
							"A. Não. A nota promissória pode ser emitida sem a garantia pessoal do aval",
						options: [0.0, 0.4],
					},
					{
						id: "e_q1_b",
						description: "Art. 75 da LUG (Decreto nº 57.663/1966",
						options: [0.0, 0.2],
					},
					{
						id: "e_q1_c",
						description:
							"B. Não. É válida a nota promissória com cláusula não à ordem",
						options: [0.0, 0.35],
					},
					{
						id: "e_q1_d",
						description:
							"Art. 77 c/c o Art. 11 da LUG (Decreto nº 57.663/1966)",
						options: [0.0, 0.3],
					},
				],
			},
			{
				id: "empresarial_q2",
				title: "Questão 2",
				maxScore: 1.25,
				items: [
					{
						id: "e_q2_a",
						description: "A. Não. Pois está enquadrada como microempresa",
						options: [0.0, 0.25, 0.3],
					},
					{
						id: "e_q2_b",
						description: "Art. 71 da Lei Complementar nº 123/2006",
						options: [0.0, 0.1],
					},
					{
						id: "e_q2_c",
						description:
							"B. Sim. É indispensável a realização de assembleia para deliberar a exclusão de sócio",
						options: [0.0, 0.2, 0.4],
					},
					{
						id: "e_q2_d",
						description:
							"Art. 70, §§ 1º e 2º, da Lei Complementar nº 123/2006 ou art. 1085, §único, CC",
						options: [0.0, 0.2],
					},
				],
			},
			{
				id: "empresarial_q3",
				title: "Questão 3",
				maxScore: 1.25,
				items: [
					{
						id: "e_q3_a",
						description:
							"A. Sim. A sociedade em recuperação judicial pode, até a aprovação do Plano de Recuperação Judicial, proibir",
						options: [0.0, 0.2, 0.3],
					},
					{
						id: "e_q3_b",
						description: "Art. 6A da Lei 11.101/05",
						options: [0.0, 0.1],
					},
					{
						id: "e_q3_c",
						description:
							"B. Não. O Conselho Fiscal nas companhias abertas deve funcionar de modo permanente",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "e_q3_d",
						description: "Art. 48-A da Lei nº 11.101/2005.",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "empresarial_q4",
				title: "Questão 4",
				maxScore: 1.25,
				items: [
					{
						id: "e_q4_a",
						description:
							"A. Sim, o credor pode exigir o pagamento da diferença entre o valor estimado e o valor real do imóvel",
						options: [0.0, 0.25, 0.3],
					},
					{
						id: "e_q4_b",
						description: "Art. 1.055, § 1º, do Código Civil.",
						options: [0.0, 0.1],
					},
					{
						id: "e_q4_c",
						description:
							"B. Não. A responsabilidade pela exata estimação do imóvel é solidária entre os sócios",
						options: [0.0, 0.2, 0.3],
					},
					{
						id: "e_q4_d",
						description:
							"Art. 1.055, § 1º, do Código Civil ou art. 1052 do Código Civil",
						options: [0.0, 0.1],
					},
				],
			},
		],
	},
	{
		id: "tributario",
		name: "Tributário",
		piece: "Inicial - Mandado de Segurança",
		sections: [
			{
				id: "tributario_peca",
				title: "",
				maxScore: 5.0,
				items: [
					{
						id: "t_p_1",
						description:
							"1. Vara Federal da Seção Judiciária de São Paulo (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_2",
						description: "2. Impetrante: 1234 Soluções Industriais Ltda (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_3",
						description: "3. Impetrado: Delegado da Receita Federal do Brasil",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_4",
						description: "4. Pessoa Jurídica interessada: União",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_5",
						description:
							"5. Cabimento de mandado de segurança em razão da existência de prova pré-constituída e da desnecessidae de dilação proabatória. Não seriam cabíveis ações como a declaratória ou a anulatória, diante da informação de que a pessoa jurídica não quer se expor ao risco de condenação em honorários de sucumbência.",
						options: [0.0, 0.2],
					},
					{
						id: "t_p_6",
						description:
							"art. 5º, LXIX, da CF ou art. 1º, da Lei n.º 12.016/2009",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_7",
						description:
							"5. Ausência do decurso do prazo de 120 dias desde a negativa do pedido  administrativo relativo à Certidão de Regularidade Fiscal.",
						options: [0.0, 0.2],
					},
					{
						id: "t_p_8",
						description: "art. 23, da Lei n.º 12.016/2009 (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_9",
						description: "6. Breve descrição dos fatos (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_10",
						description:
							"7. A impetrante já opôs embargos à execução, o débito está garantido por penhora, tendo a impetrante, nos termos do Art. 206 do CTN, direito à certidão positiva com efeitos de negativa.",
						options: [0.0, 0.7],
					},
					{
						id: "t_p_11",
						description: "art. 206, do CTN",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_12",
						description:
							"8. Cofins não incide sobre as receitas decorrentes  de exportação",
						options: [0.0, 0.7],
					},
					{
						id: "t_p_13",
						description: "Art. 149, §2º, inciso I, da CF",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_14",
						description:
							"9. O débito de IR está prescrito, uma vez que a constituição definitiva se deu há mais de cinco anos sem que tenha havido ajuizamento da execução fiscal",
						options: [0.0, 0.7],
					},
					{
						id: "t_p_15",
						description: "art. 174, do CTN",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_16",
						description:
							"10. Presença do fumus boni iuris em razão das teses apresentadas nos fundamentos de mérito (0,20)",
						options: [0.0, 0.3],
					},
					{
						id: "t_p_17",
						description:
							"11. Presença do periculum in mora, pois a impetrante necessita participar de licitação em que é requerida a junta da de Certidão de Regularidade Fiscal (0,20)",
						options: [0.0, 0.3],
					},
					{
						id: "t_p_18",
						description:
							"12. Pedido de concessão da medida liminar, suspendendo a exigibilidade do crédito tributário, para que a autoridade emita a Certidão de Regularidade Fiscal, até decisão final (0,20)",
						options: [0.0, 0.2],
					},
					{
						id: "t_p_19",
						description:
							"13. Concessão da segurança para reconhecer a existência de crédito executado com garantia; imunidade da Cofins; e extinção do crédito pela prescrição, possibilitando à impetrante a obtenção de certidão positiva com efeitos  de negativa.",
						options: [0.0, 0.2],
					},
					{
						id: "t_p_20",
						description:
							"14. Notificação da autoridade coatora para prestar informações no prazo de 10 dias (0,10).",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_21",
						description:
							"15. . Cientificar o órgão de representação judicial da União (0,10) e intimar o Ministério Público Federal (0,10).",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "t_p_22",
						description: "16. Valor da causa (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_23",
						description: "17. Local, data, nome e OAB (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "tributario_q1",
				title: "Questão 1",
				maxScore: 1.25,
				items: [
					{
						id: "t_q1_a",
						description:
							"A. Não.  A cobrança do ITBI sobre a transferência do imóvel nesta incorporação não está correta, porque o ITBI não incide sobre a transmissão de bens ou direitos incorporados ao patrimônio de pessoa jurídica em realização de capital, nem sobre a transmissão de bens ou direitos decorrente de fusão, incorporação, cisão ou extinção de pessoa jurídica",
						options: [0.0, 0.4],
					},
					{
						id: "t_q1_b",
						description:
							"conforme o Art. 156, § 2º, inciso I, da CRFB/88 ou art. 36, II, do CTN  (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_q1_c",
						description: `B. Sim. A cobrança do IPTU em face da incorporadora é válida, porque os créditos tributários relativos a impostos, cujo fato gerador seja a propriedade, o domínio útil ou a posse de bens imóveis, e, bem assim, os relativos a taxas pela prestação de serviços referentes a tais bens, ou às contribuições de melhoria, subrogam se na pessoa dos respectivos adquirentes, salvo quando a prova de sua quitação constar do título ou Sim. A pessoa jurídica de direito privado que resultar de fusão, transformação ou incorporação de outra  ou em outra é responsável pelos tributos devidos até a data do ato pelas pessoas jurídicas de direito privado  fusionadas, transformadas ou incorporadas`,
						options: [0.0, 0.55],
					},
					{
						id: "t_q1_d",
						description: "Art. 130, caput, do CTN ou art. 132, do CTN",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "tributario_q2",
				title: "Questão 2",
				maxScore: 1.25,
				items: [
					{
						id: "t_q2_a",
						description:
							"A. Sim, está correta. Os Estados, ao cobrar dos servidores ativos, dos aposentados e dos pensionistas, por meio de lei, contribuições para o custeio do regime próprio de previdência social, poderão instituir alíquotas  progressivas de acordo com o valor da base de contribuição ou dos proventos de aposentadoria e de pensões,",
						options: [0.0, 0.5],
					},
					{
						id: "t_q2_b",
						description: "art. 149, §1º, da CF (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_q2_c",
						description:
							"B. Não é válida. Compete exclusivamente à União instituir contribuições sociais distintas das contribuições  para o custeio do regime próprio de previdência social estadual ou Somente por lei complementar da União poderia ser instituída outra fonte destinada a garantir a manutenção ou expansão da seguridade social ou não está incluída na competência tributária dos Estados a criação de contribuições compulsórias para custear assistência médica e odontológica, mas apenas para o custeio do regime próprio de previdência dos servidores estaduais",
						options: [0.0, 0.55],
					},
					{
						id: "t_q2_d",
						description:
							"Art. 149, caput, da CRFB/88 ou  Art. 195, § 4º, da CRFB/88 ou art. 149, §1º, da CF",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "tributario_q3",
				title: "Questão 3",
				maxScore: 1.25,
				items: [
					{
						id: "t_q3_a",
						description:
							"A. Não tinha razão. A imunidade tributária conferida a instituições de assistência social sem fins lucrativos, pelo Art. 150, inciso VI, alínea c, da Constituição, somente alcança as entidades fechadas de previdência social privada se não houver contribuição dos beneficiários. No caso, havia também contribuição dos beneficiários, razão pela qual fica a imunidade descaracterizada.",
						options: [0.0, 0.5],
					},
					{
						id: "t_q3_b",
						description: "Súmula nº 730 do STF (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_q3_c",
						description:
							"B. Sim, tem razão. Constitui acréscimo patrimonial a atrair a incidência do imposto de renda, em caso de liquidação de entidade de previdência privada, a quantia que couber a cada participante, por rateio do patrimônio, superior ao valor das respectivas contribuições à entidade em liquidação, devidamente  atualizadas e corrigidas",
						options: [0.0, 0.55],
					},
					{
						id: "t_q3_d",
						description: "Súmula 590 do STJ ou art. 43, do CTN (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "tributario_q4",
				title: "Questão 4",
				maxScore: 1.25,
				items: [
					{
						id: "t_q4_a",
						description:
							"A. Não. A sociedade Saúde Ltda é substituída tributária, sendo parte legítima para o pedido de restituição do valor",
						options: [0.0, 0.5],
					},
					{
						id: "t_q4_b",
						description: "art. 10, da LC 87/96 (0,10)",
						options: [0.0, 0.1],
					},
					{
						id: "t_q4_c",
						description: `B. Não é correto. De acordo com o Art. 150, §7º, da CRFB/88, "a lei poderá atribuir a sujeito passivo de obrigação tributária a condição de responsável pelo pagamento de imposto ou contribuição, cujo fato gerador deva ocorrer posteriormente, assegurada a imediata e preferencial restituição da quantia paga, caso não se realize o fato gerador presumido." A correta exegese da parte final da norma indica que, quando o fato gerador ocorreu posteriormente, mas apenas parcialmente (não do modo como originalmente foi presumido, pois o fato gerador ocorreu com a base de cálculo menor que a presumida), quanto à parcela cobrada a maior, subsiste o dever do Fisco de restituir.`,
						options: [0.0, 0.55],
					},
					{
						id: "t_q4_d",
						description: "Art. 150, §7º, da CRFB/88 (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
		],
	},
	{
		id: "administrativo",
		name: "Administrativo",
		piece: "Contestação",
		sections: [
			{
				id: "administrativo_peca",
				title: "",
				maxScore: 5.0,
				items: [
					{
						id: "a_p_1",
						description: "1. Juízo da Vara Única da Comarca do Município Alfa",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_2",
						description: "2. Réu (contestante)",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_3",
						description: "3. Autor (contestado)",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_4",
						description: "5. Tempestividade da defesa",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_5",
						description: "6. Art. 335, caput, do Código de Processo Civil.",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_6",
						description:
							"7. Ilegitimidade passiva de Matheus. À luz da teoria da dupla garantia, agasalhada pela jurisprudência do Supremo Tribunal Federal, no âmbito do Tema 940, a ação por danos causados por agente público deve ser ajuizada contra o Estado, sendo parte ilegítima para a ação o autor do ato, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.",
						options: [0.0, 0.5],
					},
					{
						id: "a_p_7",
						description:
							"Art. 485, inciso VI, do Código de Processo Civil e art. 37, §6º, da CF",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_8",
						description:
							"8. Muito embora a responsabilidade civil do Estado seja objetiva, a responsabilização dos agentes públicos pressupõe a comprovação do dolo ou da culpa",
						options: [0.0, 0.7],
					},
					{
						id: "a_p_9",
						description: "Art. 37, §6º, da CRFB/88.",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_10",
						description:
							"9. A responsabilidade civil do Estado, embora objetiva, não está sujeita, como regra geral – aplicável ao caso em análise – à teoria do risco integral, mas sim à teoria do risco administrativo",
						options: [0.0, 0.6],
					},
					{
						id: "a_p_11",
						description: "Art. 37, §6º, da CRFB/88.",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_12",
						description:
							"10. João não se desincumbiu do ônus probatório previsto em lei, juntando aos autos, apenas, fotografias do seu braço, que continha diminutos cortes. Não há, portanto, comprovação efetiva dos danos materiais, estéticos e morais suportados.",
						options: [0.0, 0.6],
					},
					{
						id: "a_p_13",
						description: "Art. 373, inciso I, do Código de Processo Civil.",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_14",
						description:
							"11. A título subsidiário, em caso de condenação, o valor da indenização deverá ser atenuado, já que o evento danoso foi fruto, concomitantemente, das condutas imprudentes de Matheus, que conduzia o veículo automotor em excesso de velocidade, e de João, que avançou o sinal vermelho de trânsito, no cruzamento das vias de rolamento. Tem-se, portanto, a ocorrência de uma concausa para o advento do sinistro, a qual, embora não exclua o nexo de causalidade, atenua-o, reduzindo o quantum indenizatório",
						options: [0.0, 0.6],
					},
					{
						id: "a_p_15",
						description: "Art. 945 do Código Civil.",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_16",
						description:
							"14. Requer o acolhimento da preliminar de ilegitimidade passiva (0,20), com a extinção do processo sem a resolução de mérito em relação ao réu Matheus (0,10), nos termos do Art. 485, inciso VI, do Código de Processo Civil (0,10). Subsidiariamente, o examinando(a) deve postular pela improcedência dos pedidos constantes da petição inicial (0,3).",
						options: [0.0, 0.2, 0.3, 0.4, 0.7],
					},
					{
						id: "a_p_17",
						description:
							"15. Produção de prova documental e pericial, em especial para demonstrar a inexistência de qualquer dano estético.",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_18",
						description:
							"16. Condenação do autor ao pagamento de honorários advocatícios de sucumbência, na forma do Art. 85, caput, do Código de Processo Civil.",
						options: [0.0, 0.1],
					},
					{
						id: "a_p_19",
						description: "20. Local, data, nome e OAB (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "administrativo_q1",
				title: "Questão 1",
				maxScore: 1.25,
				items: [
					{
						id: "a_q1_a",
						description:
							"A. Sim. O recurso administrativo tramitará, no máximo, por três instâncias administrativas",
						options: [0.0, 0.5],
					},
					{
						id: "a_q1_b",
						description: "Art. 57 da Lei nº 9.784/1999.",
						options: [0.0, 0.1],
					},
					{
						id: "a_q1_c",
						description:
							"B. Não. O recurso administrativo não tem efeito suspensivo automático, podendo ser atribuído de ofício ou a pedido, caso haja justo receio de prejuízo de difícil ou incerta reparação",
						options: [0.0, 0.55],
					},
					{
						id: "a_q1_d",
						description:
							"Art. 61, caput e parágrafo único, da Lei nº 9.784/1999.",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "administrativo_q2",
				title: "Questão 2",
				maxScore: 1.25,
				items: [
					{
						id: "a_q2_a",
						description:
							"A. O Estado Alfa empregará o termo de colaboração para celebrar a parceria desejada com determinada organização da sociedade civil, por se tratar do instrumento utilizado para a consecução de finalidades de interesse público e recíproco, propostas pela Administração Pública, e que envolvam a transferência de recursos financeiros",
						options: [0.0, 0.55],
					},
					{
						id: "a_q2_b",
						description:
							"Art. 2º, inciso VII, ou do Art. 16, caput, ambos da Lei no 13.019/2014.",
						options: [0.0, 0.1],
					},
					{
						id: "a_q2_c",
						description:
							"B. Não. A organização da sociedade civil Beta poderá celebrar a parceria com o Estado Alfa, pois as irregularidades que ensejaram a rejeição das contas foram sanadas, sendo certo que os débitos estão em situação regular de parcelamento junto ao Poder Público ou a organização da sociedade civil Beta não poderá celebrar a parceria com o Estado Alfa, pois, embora tenha sanado as irregularidades não quitou os débitos, tendo apenas parcelado-os.",
						options: [0.0, 0.5],
					},
					{
						id: "a_q2_d",
						description:
							"Art. 39, inciso IV, alínea a, e § 4º, da Lei no 13.019/2014.",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "administrativo_q3",
				title: "Questão 3",
				maxScore: 1.25,
				items: [
					{
						id: "a_q3_a",
						description:
							"A. Não. Como Lucas é contrário ao tombamento do bem móvel que lhe pertence, o Poder Público poderá efetivar o tombamento compulsório, na forma do Art. 8º ou do Art. 6º ou art. 9º, do Decreto-Lei no 25/1937.",
						options: [0.0, 0.5],
					},
					{
						id: "a_q3_b",
						description: "Art. 18 da Lei  nº 13.019/2014.",
						options: [0.0, 0.1],
					},
					{
						id: "a_q3_c",
						description:
							"B. Sim. O bem tombado pode sair do país para fins de intercâmbio cultural, por curto prazo e sem trânsferência de domínio, a juízo do Conselho Consultivo do Patrimônio Cultural do Iphan",
						options: [0.0, 0.55],
					},
					{
						id: "a_q3_d",
						description: "Art. 14 do Decreto-lei no 25/1937.",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "administrativo_q4",
				title: "Questão 4",
				maxScore: 1.25,
				items: [
					{
						id: "a_q4_a",
						description:
							"A. Não. Caso os equipamentos só possam ser fornecidos por produtor exclusivo, estar-se-á diante de uma situação de inexigibilidade de licitação",
						options: [0.0, 0.5],
					},
					{
						id: "a_q4_b",
						description: "Art. 74, inciso I, da Lei no 14.133/2021.",
						options: [0.0, 0.1],
					},
					{
						id: "a_q4_c",
						description:
							"B. Em se tratando de contratação direta indevida, Caio, agente público responsável pela contratação, e João Santos, contratado, responderão solidariamente pelo dano causado ao erário, sem prejuízo de outras sanções legais cabíveis",
						options: [0.0, 0.55],
					},
					{
						id: "a_q4_d",
						description: "Art. 73 da Lei no 14.133/2021.",
						options: [0.0, 0.1],
					},
				],
			},
		],
	},

	{
		id: "trabalho",
		name: "Trabalho",
		piece: "Recurso Ordinário Adesivo",
		sections: [
			{
				id: "trabalho_peca",
				title: "",
				maxScore: 5.0,
				items: [
					{
						id: "t_p_1",
						description:
							"1. Elaboração de um Recurso Ordinário Adesivo interporto perante o juízo da 100ª Vara do Trabalho de Recife, PE (0,10) e com razões recursais ao TRT de Pernambuco (0,10)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "t_p_2",
						description:
							"2. Indicação da Súmula 283 do TST ou Art. 997, §1º, do CPC",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_3",
						description:
							"3. Nome e qualificação das partes: Plinio Souza (recorrente) e Sapataria Conforto dos Pés Ltda. (recorrida)",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "t_p_4",
						description:
							"4. Indicação da tempestividade, por ser respeitado o prazo legal de 8 dias.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_5",
						description:
							"5. Preparo: ausência de custas (beneficiário da justiça gratuita - 0,10) e depósito recursal (empregado-recorrente - 0,10).",
						options: [0.0, 0.1, 0.2],
					},
					{
						id: "t_p_6",
						description:
							"6. Alegar que a prescrição é contada da data do ajuizamento da ação e não da data da citação (0,5)",
						options: [0.0, 0.4],
					},
					{
						id: "t_p_7",
						description:
							"Art. 7º, XXIX, da CRFB/1988 OU Art. 11 da CLT OU Súmula 308, I, do TST.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_8",
						description:
							"7. Requerimento de juntada de documento novo conhecido após a sentença para comprovação do dano moral.",
						options: [0.0, 0.3],
					},
					{ id: "t_p_9", description: "Súmula 8 do TST.", options: [0.0, 0.1] },
					{
						id: "t_p_10",
						description:
							"8. Requerimento de reforma da sentença quanto às horas extras, pois a jornada do recorrente ultrapassava 44 horas semanais.",
						options: [0.0, 0.4],
					},
					{
						id: "t_p_11",
						description: "Art. 7º, XIII, da CRFB/1988 OU Art. 58 da CLT.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_12",
						description:
							"9. Requerimento de reforma da sentença para deferir a equiparação salarial, vez que a diferenciação no percentual das comissões viola a isonomia.",
						options: [0.0, 0.4],
					},
					{
						id: "t_p_13",
						description:
							"Art. 5º da CRFB/1988 OU Art. 7, XXX, da CRFB/1988 OU Art. 457, §1º, da CLT OU Art. 461 da CLT.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_14",
						description:
							"10. Requerimento de reforma da sentença quanto ao pagamento das comissões sobre as vendas parceladas.",
						options: [0.0, 0.4],
					},
					{
						id: "t_p_15",
						description: "Art. 466, §1º, da CLT OU Art. 466, §2º, da CLT.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_16",
						description:
							"11. Requerer pagamento de indenização por dano moral em razão do tratamento vexatório recebido.",
						options: [0.0, 0.4],
					},
					{
						id: "t_p_17",
						description:
							"Art. 186 do CC OU Art. 187 do CC OU Art. 927 do CC OU Art. 5º, X, da CRFB/1988 OU Art. 223-B da CLT OU Art. 223-C da CLT OU Art. 223-E da CLT.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_18",
						description:
							"12. Sustentar que a alegação de justa causa não afasta a controvérsia com relação às verbas rescisórias.",
						options: [0.0, 0.4],
					},
					{
						id: "t_p_19",
						description: "Art. 467 da CLT OU Art. 477, §8º, da CLT.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_20",
						description:
							"13. Requerimento de reforma da sentença para majoração dos honorários advocatícios da parte autora para 15% e reforma dos honorários da ré.",
						options: [0.0, 0.4],
					},
					{
						id: "t_p_21",
						description: "Art. 791-A da CLT.",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_22",
						description: "11. Conhecimento do recurso",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_23",
						description: "12. Provimento para reformar a sentença",
						options: [0.0, 0.1],
					},
					{
						id: "t_p_24",
						description: "13. Local, Data, Advogado e OAB (0,10)",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "trabalho_q1",
				title: "Questão 1",
				maxScore: 1.25,
				items: [
					{
						id: "t_q1_a",
						description: "A. Luana tem direito a intervalos para amamentação",
						options: [0.0, 0.4],
					},
					{ id: "t_q1_b", description: "Art. 396 CLT", options: [0.0, 0.2] },
					{
						id: "t_q1_c",
						description:
							"B. Impetrar mandado de segurança contra tutela de urgência",
						options: [0.0, 0.55],
					},
					{ id: "t_q1_d", description: "Súmula 414 TST", options: [0.0, 0.1] },
				],
			},
			{
				id: "trabalho_q2",
				title: "Questão 2",
				maxScore: 1.25,
				items: [
					{
						id: "t_q2_a",
						description:
							"A. Sustentar  que é ilegal fixar limite de idade máximo para a contratação.",
						options: [0.0, 0.5],
					},
					{
						id: "t_q2_b",
						description:
							"Art. 27 da Lei nº 10.741/2003 (Estatuto da Pessoa Idosa) OU Art. 373-A, I, da CLT OU Art. 7º, XXX, da CRFB/88 OU Art. 1º da Lei nº 9.029/1995.",
						options: [0.0, 0.1],
					},
					{
						id: "t_q2_c",
						description:
							"B. Deverão ser aduzidas razões finais no prazo de 10 minutos.",
						options: [0.0, 0.55],
					},
					{
						id: "t_q2_d",
						description: "Art. 850 da CLT.",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "trabalho_q3",
				title: "Questão 3",
				maxScore: 1.25,
				items: [
					{
						id: "t_q3_a",
						description: "A. Trata-se do instituto da culpa recíproca.",
						options: [0.0, 0.5],
					},
					{
						id: "t_q3_b",
						description: "Art. 484 da CLT OU Súmula 14 do TST.",
						options: [0.0, 0.1],
					},
					{
						id: "t_q3_c",
						description: "B. Deverão ser apresentados Embargos à Execução.",
						options: [0.0, 0.55],
					},
					{
						id: "t_q3_d",
						description: "Art. 884 da CLT.",
						options: [0.0, 0.1],
					},
				],
			},
			{
				id: "trabalho_q4",
				title: "Questão 4",
				maxScore: 1.25,
				items: [
					{
						id: "t_q4_a",
						description:
							"A. Deverá ser apresentada Exceção de Incompetência Territorial.",
						options: [0.0, 0.5],
					},
					{
						id: "t_q4_b",
						description: "Art. 800 da CLT.",
						options: [0.0, 0.1],
					},
					{
						id: "t_q4_c",
						description:
							"B. Alegar que Pedro integra categoria diferenciada como motorista.",
						options: [0.0, 0.55],
					},
					{
						id: "t_q4_d",
						description: "Art. 511, §3º, da CLT OU Súmula 374 do TST.",
						options: [0.0, 0.1],
					},
				],
			},
		],
	},
	{
		id: "penal",
		name: "Penal",
		piece: "Memoriais",
		sections: [
			{
				id: "penal_peca",
				title: "",
				maxScore: 5.0,
				items: [
					{
						id: "p_p_1",
						description:
							"1. Endereçamento: Vara Criminal da comarca de Flores/CB",
						options: [0.0, 0.1],
					},
					{
						id: "p_p_2",
						description:
							"2. Fundamento legal: Art. 403, §3º ou 404, parágrafo único do CPP",
						options: [0.0, 0.1],
					},
					{
						id: "p_p_3",
						description: "3. Tempestividade: 5 dias",
						options: [0.0, 0.1],
					},
					{
						id: "p_p_4",
						description:
							"4. Indicação dos artigos 403, §3º ou 404 parágrafo único do CPP",
						options: [0.0, 0.1],
					},
					{
						id: "p_p_5",
						description:
							"5. Mérito: Tentativa - Causa de diminuição (0,30) + Ausência de inversão da posse (0,30)",
						options: [0.0, 0.2, 0.3, 0.5, 0.6],
					},
					{
						id: "p_p_5_fund",
						description:
							"5.1. Fundamento Tentativa: Iter criminis interrompido (0,10) + Art. 14, II, CP ou Súmula 582 STJ (0,10) + Desclassificação (0,10)",
						options: [0.0, 0.1, 0.2, 0.3],
					},
					{
						id: "p_p_6",
						description:
							"6. Afastamento majorante arma de fogo (0,30) + Simulacro ou Crime Impossível art. 17 CP (0,20)",
						options: [0.0, 0.2, 0.3, 0.5],
					},
					{
						id: "p_p_7",
						description:
							"7. Pena-base no mínimo / Afastamento maus antecedentes (0,20) + Já utilizado para agravar (0,10) + Súmula 241 STJ (0,10)",
						options: [0.0, 0.1, 0.2, 0.3, 0.4],
					},
					{
						id: "p_p_8",
						description: "8. Atenuante Idade (0,20) + Art. 65, I CP (0,10)",
						options: [0.0, 0.1, 0.2, 0.3],
					},
					{
						id: "p_p_9",
						description:
							"9. Atenuante Confissão (0,20) + Art. 65, III, 'd' CP (0,10)",
						options: [0.0, 0.1, 0.2, 0.3],
					},
					{
						id: "p_p_10",
						description:
							"10. Regime inicial semiaberto (0,20) + Art. 33, §2º, 'b' CP ou Súmula 269 STJ (0,10)",
						options: [0.0, 0.1, 0.2, 0.3],
					},
					{
						id: "p_p_11",
						description:
							"11. Suspensão Condicional da Pena / Sursis (0,20) + Art. 77, I CP ou Súmula 499 STF (0,10)",
						options: [0.0, 0.1, 0.2, 0.3],
					},
					{
						id: "p_p_pedidos",
						description:
							"12. Pedidos: Afastamento majorante, Tentativa, Pena-base mínima, Atenuantes, Regime e Sursis",
						options: [0.0, 0.2, 0.4, 0.6, 0.8, 1.0],
					},
					{
						id: "p_p_14",
						description:
							"13. Prazo: 9 de fevereiro de 2026 (0,10) + Local, Data, Nome e OAB (0,10)",
						options: [0.0, 0.1, 0.2],
					},
				],
			},
			{
				id: "penal_q1",
				title: "Questão 1",
				maxScore: 1.25,
				items: [
					{
						id: "p_q1_a",
						description:
							"A. Aberratio Delicti / Lesão Corporal Culposa (0,30) + Concurso Formal Perfeito (0,20) + Art. 70 ou 74 CP (0,10)",
						options: [0.0, 0.1, 0.25, 0.3, 0.5, 0.6],
					},
					{
						id: "p_q1_b",
						description:
							"B. Ilegitimidade MP (Dano) (0,30) + Ação Penal Privada (0,25) + Art. 167 CP ou 564, II, CPP (0,10)",
						options: [0.0, 0.1, 0.25, 0.3, 0.4, 0.55, 0.65],
					},
				],
			},
			{
				id: "penal_q2",
				title: "Questão 2",
				maxScore: 1.25,
				items: [
					{
						id: "p_q2_a",
						description:
							"A. Nulidade falta de contrarrazões (0,55) + Súmula 707 STF ou Art. 5, LV CF (0,10)",
						options: [0.0, 0.1, 0.2, 0.3, 0.55, 0.65],
					},
					{
						id: "p_q2_b",
						description:
							"B. Atipicidade ou Desclassificação Estelionato / Analogia in malam partem",
						options: [0.0, 0.25, 0.3, 0.5, 0.6],
					},
				],
			},
			{
				id: "penal_q3",
				title: "Questão 3",
				maxScore: 1.25,
				items: [
					{
						id: "p_q3_a",
						description:
							"A. Irretroatividade lei mais gravosa (0,55) + Art. 2, parágrafo único CP ou Art. 5, XL CF (0,10)",
						options: [0.0, 0.1, 0.2, 0.3, 0.5, 0.55, 0.65],
					},
					{
						id: "p_q3_b",
						description:
							"B. Reformatio in pejus indireta (0,50) + Art. 617 CPP (0,10)",
						options: [0.0, 0.1, 0.25, 0.3, 0.5, 0.6],
					},
				],
			},
			{
				id: "penal_q4",
				title: "Questão 4",
				maxScore: 1.25,
				items: [
					{
						id: "p_q4_a",
						description:
							"A. Progressão regime semiaberto 40% (0,55) + Art. 112, V da LEP (0,10)",
						options: [0.0, 0.1, 0.45, 0.55, 0.65],
					},
					{
						id: "p_q4_b",
						description:
							"B. Petição simples ao Juízo da Execução (0,50) + Art. 66, III, 'b' da LEP (0,10)",
						options: [0.0, 0.1, 0.4, 0.5, 0.6],
					},
				],
			},
		],
	},
];
