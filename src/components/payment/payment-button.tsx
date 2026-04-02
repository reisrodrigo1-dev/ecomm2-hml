"use client";

import { Button } from "@/components/ui/button";
import { useFetchCart } from "@/hooks/handle-fetch-cart";
import { loadingStore } from "@/store/loading-store";
import { usePathname } from "next/navigation";

const PaymentButton = () => {
	const { isLoadingPayment } = loadingStore();
	const path = usePathname();
	const { data } = useFetchCart();

	if (path === "/pagamento" || path === "/checkout")
		return (
			<Button
				disabled={isLoadingPayment || (data && data.products.length <= 0)}
				className="bg-accent-primary"
				type="submit"
				form="checkout-form"
			>
				{isLoadingPayment ? "Carregando pagamento..." : "Finalizar compra"}
			</Button>
		);
};

export { PaymentButton };
