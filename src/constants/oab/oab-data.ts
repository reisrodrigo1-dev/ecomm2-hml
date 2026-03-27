import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesOab: Categories = {
	Exame46: {
		id: CategoryIds.OAB_EXAME_46,
		name: "EXAME - 46",
		categoryUrlKey: "OAB-1-Fase-46-Exame",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: true,
		itemsPerView: 4,
	},

	Exame47: {
		id: CategoryIds.OAB_EXAME_47,
		name: "EXAME - 47",
		categoryUrlKey: "OAB-1-Fase-47-Exame",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: true,
		itemsPerView: 4,
	},

	Exame48: {
		id: CategoryIds.OAB_EXAME_48,
		name: "EXAME - 48",
		categoryUrlKey: "OAB-1-Fase-48-Exame",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: true,
		itemsPerView: 4,
	},

	EVENTOS: {
		id: CategoryIds.OAB_EVENT,
		name: "EVENTOS",
		categoryUrlKey: "oab-1-fase-eventos",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: false,
	},
	ASSINATURAS: {
		id: CategoryIds.OAB_ASS,
		name: "PLANOS DE ASSINATURA",
		categoryUrlKey: "oab-1-fase-planos-de-assinatura",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: true,
	},
} as const;

const events: Categories = {
	events: {
		id: CategoryIds.EVENTOS_PRIMEIRA_FASE,
		name: "EVENTOS",
		categoryUrlKey: "eventos",
		frontendType: FrontendType.OAB,
		urlKey: "",
		colors: { primary: "bg-course-oab-primary" },
		title: "EVENTOS",
		active: true,
	},
} as const;

const categoryEnumEvents = Object.values(events).filter((item) => item.active);
const categoryEnumOAB = Object.values(categoriesOab).filter(
	(item) => item.active,
);

const calendarOab: Record<"exame46", Calendar[]> = {
	exame46: [
		{
			content: "Período de inscrições",
			day: "02 a 09",
			month: "Fev",
			id: 1,
			expired: true,
		},
		{
			content: "Início Cronograma 80 dias 1ª Fase OAB",
			day: "09",
			month: "Fev",
			id: 2,
			expired: true,
		},
		{
			content: "Início Cronograma 70 dias 1ª Fase OAB",
			day: "23",
			month: "Fev",
			id: 20,
			expired: true,
		},
		{
			content: "Início Cronograma 60 dias 1ª Fase OAB",
			day: "02",
			month: "Mar",
			id: 3,
			expired: true,
		},
		{
			content: "Início Cronograma 45 dias 1ª Fase OAB",
			day: "16",
			month: "Mar",
			id: 19082413,
			expired: true,
		},
		{
			content:
				"Publicação do Edital complementar (reaproveitamento da 1ª fase)",
			day: "26",
			month: "Mar",
			id: 4,
		},
		{
			content: "Cronograma 30 dias",
			day: "30",
			month: "Mar",
			id: 90109249801,
		},
		{
			content: "Prazo limite para pagamento da taxa de inscrição OAB 46º",
			day: "06",
			month: "Abr",
			id: 5,
		},
		{
			content: "Realização da 1 ª fase (prova objetiva)",
			day: "03",
			month: "Mai",
			id: 6,
		},
		{
			content: "Realização da 2ª fase (prova prático-profissional)",
			day: "21",
			month: "Jun",
			id: 7,
		},
		{
			content: "Prazo recursal acerca do resultado preliminar da 2ª fase",
			day: "15 a 17",
			month: "Jul",
			id: 8,
		},
		{
			content:
				"Decisão dos recursos acerca do resultado preliminar e divulgação do resultado final do Exame 46º",
			day: "29",
			month: "Jul",
			id: 9,
		},
	],
} as const;

const oabVideos = [
	{
		id: 1,
		img: "https://campanhas.meucurso.com.br/thumb_oa1-01.jpg",
		link: "https://youtube.com/embed/FK7WRfIvIxc",
	},
	{
		id: 2,
		img: "https://campanhas.meucurso.com.br/thumb_oa1-02.jpg",
		link: "https://www.youtube.com/embed/0jubwKSQmsE",
	},
	{
		id: 3,
		img: "https://campanhas.meucurso.com.br/thumb_oa1-03.jpg",
		link: "https://www.youtube.com/embed/PoZgX5WoBWk",
	},
];

export {
	calendarOab,
	categoriesOab,
	categoryEnumEvents,
	categoryEnumOAB,
	events,
	oabVideos,
};
