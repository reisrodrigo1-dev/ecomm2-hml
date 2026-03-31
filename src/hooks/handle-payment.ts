import { sendGTMEvent, sendGTMEvent } from "@next/third-parties/google";
import { useMutation, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, toast } from "sonner";
import { FrontendType } from "@/constants/categories-data";
import { toastData } from "@/constants/toast-data";
import { useCartData } from "@/hooks/handle-fetch-cart";
import { paymentService } from "@/services/service-checkout";
import { useCoupon } from "@/store/coupon-store";
import { loadingStore } from "@/store/loading-store";
import { useSuccessCheckoutModal } from "@/store/success-payment-store";

const usePayment = () => {
	const queryClient = useQueryClient();
	const { products, subtotal } = useCartData();
	const { setIsLoadingPayment } = loadingStore();
	const { handleIsModalOpen } = useSuccessCheckoutModal();

	const { couponName } = useCoupon();

	const prevState = {
		products,
		subtotal,
		couponName,
	};

	return useMutation({
		mutationFn: async ({ data, type }: Payment) => {
			setIsLoadingPayment();

			const res = await paymentService({ type, data });

			if (!res.ok) throw new Error(res.message);

			return { type, data: res.data };
		},

		onSuccess: ({ data, type }) => {
			if (type === "card" && prevState.subtotal > 0) {
				sendGTMEvent({
					event: "purchase",
					ecommerce: {
						transaction_id: crypto.randomUUID(),
						currency: "BRL",
						value: prevState.subtotal,
						coupon: prevState.couponName,

						items: prevState.products.map((item) => ({
							item_id: item.ProductId,
							item_name: item.Name,
							price: item.SpecialPrice,
							quantity: 1,
						})),
					},
				});
			}

			if (!data) return;
			setIsLoadingPayment();
			queryClient.invalidateQueries({ queryKey: ["cart"] });
			return handleIsModalOpen({
				req: { ...data, frontendType: FrontendType.DEFAULT },
				type,
			});
		},

		onError: (e) => {
			setIsLoadingPayment();
			if (e instanceof Error) return toast.error(e.message);
			return toast.error(toastData.checkout.error);
		},
	});
};

export { usePayment };
