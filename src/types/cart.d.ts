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
	fetchCart: () => Promise<void>;
	resetCart: () => void;
	addCartItem: ({
		URLKey,
		childProduct,
	}: { URLKey: string; childProduct?: Product }) => Promise<
		| {
				redirect?: string;
		  }
		| undefined
	>;
}
