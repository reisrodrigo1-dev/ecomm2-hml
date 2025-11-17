import { useCartData } from "@/hooks/handle-fetch-cart";
import { couponService } from "@/services/service-coupon";
import { useCoupon } from "@/store/coupon-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

interface CouponMutationReq {
	orderId?: number | null;
	couponName: string;
}

const useAddCoupon = () => {
	const queryClient = useQueryClient();
	const { products } = useCartData();
	const {
		setCoupon,
		resetCoupon,
		couponName,
		startTimer,
		restartTimer,
		isTimerRunning,
	} = useCoupon();

	const handleStartTimer = () => {
		if (isTimerRunning) return restartTimer(1, resetCoupon);

		return startTimer(1, resetCoupon);
	};

	return useMutation({
		mutationKey: ["set-coupon"],
		onMutate: () => {
			if (!products.length) throw new Error("Não há produtos no carrinho");
		},
		mutationFn: async ({ orderId, couponName }: CouponMutationReq) => {
			const res = await couponService({
				orderId: orderId ?? 0,
				coupon: couponName,
			});

			if (!res.ok) throw new Error(res.message);

			return res.data.DiscountAmount;
		},

		onSuccess: (discount: number) => {
			setCoupon({ DiscountAmount: discount, couponName });
			handleStartTimer();

			queryClient.invalidateQueries({ queryKey: ["cart"] });

			toast.success("Cupom aplicado!");
		},
		onError: ({ message }) => toast.error(message),
	});
};

export { useAddCoupon };
