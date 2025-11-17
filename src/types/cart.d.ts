interface Cart {
	products: CartProduct[];
	subtotal: number;
	total: number;
	orderId: number | null;
	isLoadingPayment: boolean;
	isFetchLoading: boolean;
	setLoadingPayment: VoidFunction;

	updateSubtotal: (products: CartProduct[]) => {
		total: number;
		subtotal: number;
	};
	deleteCartItems: (sku: string) => Promise<void>;
	resetCart: () => void;
}
