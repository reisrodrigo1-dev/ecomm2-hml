import { calculateDiscount, getEffectivePrice } from "@/lib/cart-utils";
import { create } from "zustand";
import { useCoupon } from "./coupon-store";

const defaultState = {
	products: [],
	subtotal: 0,
	total: 0,
	orderId: null,
	isLoadingPayment: false,
	isFetchLoading: false,
};

const useCart = create<Cart>()((set, get) => ({
	...defaultState,
	setLoadingPayment: () => set({ isLoadingPayment: !get().isLoadingPayment }),

	updateSubtotal: (products) => {
		const couponState = useCoupon.getState();
		const { isPixSelected, DiscountAmount, pixDiscountPercentage } =
			couponState;

		const selectedProducts = products?.filter((item) => !item.Selected);

		const newSubtotal = selectedProducts?.reduce((total, product) => {
			const effectivePrice = getEffectivePrice({ ...product, qty: 1 });
			return total + effectivePrice;
		}, 0);

		const discount = calculateDiscount({
			subtotal: newSubtotal,
			isPixSelected,
			discountAmount: DiscountAmount,
			pixDiscountPercentage,
		});

		const value = {
			subtotal: newSubtotal,
			total: Math.max(0, newSubtotal - discount),
		};

		set(value);

		return value;
	},

	deleteCartItems: async (sku: string) => {},

	resetCart: () => set(defaultState),
}));

export { useCart };
