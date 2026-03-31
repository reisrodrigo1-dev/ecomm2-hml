import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesCont: Categories = {
	TRIBUNAIS: {
		id: CategoryIds.CONT_TRIB,
		name: "TRIBUNAIS E MP",
		categoryUrlKey: "concursos-publicos-tribunais---mp",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},

	PROCURADORIAS: {
		id: CategoryIds.CONT_PROC,
		name: "PROCURADORIAS",
		categoryUrlKey: "concursos-publicos-procuradorias",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	ENAM: {
		id: CategoryIds.CONT_ENAM,
		name: "ENAM",
		categoryUrlKey: "enam",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	ASSINATURAS: {
		id: CategoryIds.CONT_ASS,
		name: "PLANOS DE ASSINATURA",
		categoryUrlKey: "concursos-publicos-planos-de-assinatura",
		frontendType: FrontendType.CONT,
		urlKey: "",
		colors: { primary: "bg-course-contests-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
} as const;

const contestVideos = [
	{
		id: 1,

		link: "https://www.youtube.com/embed/a25D8vKghcY",
	},
	{
		id: 2,

		link: "https://www.youtube.com/embed/ageemPxk7io",
	},
	{
		id: 3,

		link: "https://www.youtube.com/embed/FCB7rYuezGg",
	},
	// {
	// 	id: 4,

	// 	link: "https://www.youtube.com/embed/TvRG-mAsZ3U",
	// },
	// {
	// 	id: 5,

	// 	link: "https://www.youtube.com/embed/lcCTrvMDX4k",
	// },
];

const contestCards: CourseCards[] = [
	{
		id: 1,
		name: "Concursos Assinaturas",
		url: "/categorias/concursos-publicos-planos-de-assinatura",
		image: "/courses/contest/capa_ASSINATURAS.png",
		imageMobile: "/courses/contest/mobile/capa_ASSINATURAS.png",
	},
	{
		id: 2,
		name: "Concursos Procuradorias",
		url: "/categorias/concursos-publicos-procuradorias",
		image: "/courses/contest/capa_PROCURADORIAS.png",
		imageMobile: "/courses/contest/mobile/capa_PROCURADORIAS.png",
	},
	{
		id: 3,
		name: "Concursos Tribunais",
		url: "/categorias/concursos-publicos-tribunais-e-mp",
		image: "/courses/contest/capa_TRIBUNAIS.png",
		imageMobile: "/courses/contest/mobile/capa_TRIBUNAIS.png",
	},
	{
		id: 4,
		name: "Concursos ENAM",
		url: "/pagina-enam",
		image: "/courses/contest/capa_ENAM.png",
		imageMobile: "/courses/contest/mobile/capa_ENAM.png",
	},
];

const categoryEnumCONT = [
	categoriesCont.TRIBUNAIS,
	categoriesCont.PROCURADORIAS,
	categoriesCont.ENAM,
	categoriesCont.ASSINATURAS,
];

export { categoryEnumCONT, contestVideos, contestCards };
