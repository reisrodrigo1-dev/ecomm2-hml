import { create } from "zustand";

interface ExitIntentModalStore {
	isOpen: boolean;
	setIsOpen: (open: boolean) => void;
}

const useExitIntentModalStore = create<ExitIntentModalStore>((set) => ({
	isOpen: false,
	setIsOpen: (open) => set({ isOpen: open }),
}));

export { useExitIntentModalStore };
