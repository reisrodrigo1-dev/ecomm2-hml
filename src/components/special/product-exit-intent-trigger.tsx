"use client";

import { useProductExitIntent } from "@/hooks/use-product-exit-intent";

const ProductExitIntentTrigger = () => {
	useProductExitIntent();

	return null;
};

export { ProductExitIntentTrigger };
