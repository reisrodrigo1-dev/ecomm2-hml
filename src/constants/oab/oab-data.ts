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

export { categoryEnumEvents, categoryEnumOAB, events, oabVideos };
