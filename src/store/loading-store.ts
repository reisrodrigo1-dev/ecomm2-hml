import { create } from "zustand";

interface LoadingStore {
	isLoadingPayment: boolean;
	setIsLoadingPayment: VoidFunction;
}

const loadingStore = create<LoadingStore>((set, get) => ({
	isLoadingPayment: false,
	setIsLoadingPayment: () => set({ isLoadingPayment: !get().isLoadingPayment }),
}));

export { loadingStore };
