interface ResponseQueryCart {
	products: Product[];
	orderId: number | null;
	value: {
		total: number;
		subtotal: number;
	};
}
