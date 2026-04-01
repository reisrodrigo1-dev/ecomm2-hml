import { CategoryIds } from "@/constants/categories-data";
import { meuCursoLinks } from "@/constants/links";

interface HeaderLink {
	id: number;
	link: string;
	text: string;
	bold: boolean;
	target: "_self" | "_blank";
	isDeactive?: boolean;
}

const newHeaderLinks = [
	{
		id: 1,
		name: "OAB",
		items: [
			{
				id: 1,
				categoryId: CategoryIds.OAB,
				name: "OAB 1 Fase",
				link: "/cursos/cursos-oab-1fase",
			},
			{
				id: 2,
				categoryId: CategoryIds.OAB_2,
				name: "OAB 2 Fase",
				link: "/cursos/cursos-oab-2fase",
			},
		],
	},
	{},
	{},
];

const headerLinks: HeaderLink[] = [
	{
		id: 1,
		link: "/adv-do-futuro",
		text: "Advocacia do Futuro",
		bold: true,
		target: "_self",
	},
	{
		id: 2,
		link: "/sobre",
		text: "Sobre Nós",
		bold: false,
		target: "_self",
	},
	{
		id: 3,
		link: "/eventos",
		text: "Eventos Gratuitos",
		bold: false,
		target: "_self",
		isDeactive: true,
	},
	{
		id: 4,
		link: "/livraria",
		text: "Livraria",
		bold: false,
		target: "_self",
	},
	{
		id: 5,
		link: meuCursoLinks.blog,
		text: "Blog",
		bold: false,
		target: "_blank",
	},
];

export { headerLinks };
