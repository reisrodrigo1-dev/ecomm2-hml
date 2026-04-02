import { create } from "zustand";

interface PendingCartItem {
	URLKey: string;
	quantity: number;
	childProduct?: Product;
	redirectToCart?: boolean;
}

interface PendingCartStore {
	pendingItem: PendingCartItem | null;
	setPendingItem: (item: PendingCartItem) => void;
	clearPendingItem: () => void;
}

const usePendingCart = create<PendingCartStore>()((set) => ({
	pendingItem: null,
	setPendingItem: (item) => set({ pendingItem: item }),
	clearPendingItem: () => set({ pendingItem: null }),
}));

export { usePendingCart, type PendingCartItem };
