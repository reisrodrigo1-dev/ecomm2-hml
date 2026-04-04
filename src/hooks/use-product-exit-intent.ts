import { useEffect } from "react";
import { useExitIntentModalStore } from "@/store/exit-intent-modal-store";

const PRODUCT_EXIT_INTENT_SESSION_KEY = "product-exit-intent-shown-v3";
const EXIT_INTENT_ACTIVATION_DELAY_MS = 1200;
const DEV_RETRIGGER_COOLDOWN_MS = 3000;

const useProductExitIntent = () => {
	const setIsOpen = useExitIntentModalStore((state) => state.setIsOpen);

	useEffect(() => {
		if (typeof window === "undefined") return;
		const isDev = process.env.NODE_ENV === "development";

		const isDesktopLike =
			window.innerWidth >= 1024 ||
			window.matchMedia("(hover: hover)").matches ||
			window.matchMedia("(pointer: fine)").matches;

		if (!isDesktopLike) return;
		if (
			!isDev &&
			sessionStorage.getItem(PRODUCT_EXIT_INTENT_SESSION_KEY) === "1"
		)
			return;

		let hasTriggered = false;
		let isArmed = false;
		let lastTriggerAt = 0;

		const openModal = () => {
			if (!isArmed) return;

			if (isDev) {
				const now = Date.now();

				if (now - lastTriggerAt < DEV_RETRIGGER_COOLDOWN_MS) return;
				lastTriggerAt = now;
			} else if (hasTriggered) {
				return;
			}

			hasTriggered = true;
			setIsOpen(true);

			if (!isDev) {
				sessionStorage.setItem(PRODUCT_EXIT_INTENT_SESSION_KEY, "1");
			}
		};

		const armTimeout = window.setTimeout(() => {
			isArmed = true;
		}, EXIT_INTENT_ACTIVATION_DELAY_MS);

		const handleMouseMove = (event: MouseEvent) => {
			if (event.clientY > 8) return;

			openModal();
		};

		const handleMouseOut = (event: MouseEvent) => {
			const leavingWindow = !event.relatedTarget;
			const leavingFromTop = event.clientY <= 10;

			if (!leavingWindow || !leavingFromTop) return;

			openModal();
		};

		const handleMouseLeave = (event: MouseEvent) => {
			if (event.clientY > 10) return;

			openModal();
		};

		const handleWindowBlur = () => {
			openModal();
		};

		document.addEventListener("mousemove", handleMouseMove);
		window.addEventListener("mouseout", handleMouseOut);
		document.documentElement.addEventListener("mouseleave", handleMouseLeave);
		window.addEventListener("blur", handleWindowBlur);

		return () => {
			window.clearTimeout(armTimeout);
			document.removeEventListener("mousemove", handleMouseMove);
			window.removeEventListener("mouseout", handleMouseOut);
			document.documentElement.removeEventListener(
				"mouseleave",
				handleMouseLeave,
			);
			window.removeEventListener("blur", handleWindowBlur);
		};
	}, [setIsOpen]);
};

export { PRODUCT_EXIT_INTENT_SESSION_KEY, useProductExitIntent };
