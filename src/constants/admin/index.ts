interface PageAdminTypeInterface {
	text: string;
	value: string;
}

export const pageAdminTypes: Map<string, PageAdminTypeInterface> = new Map([
	["event", { text: "Eventos", value: "1" }],
	["product", { text: "Produto", value: "2" }],
	["professor", { text: "Professor", value: "3" }],
]);
