import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { couponService } from "@/services/service-coupon";
import { useCoupon } from "@/store/coupon-store";

interface CouponInterface {
	orderId: number;
	couponName: string;
}

const useApplyCoupon = () => {
	const { setCoupon } = useCoupon();

	return useMutation({
		mutationKey: ["set-coupon"],
		mutationFn: async ({ couponName, orderId }: CouponInterface) => {
			const { data, message, ok } = await couponService({
				orderId: orderId ?? 0,
				couponName,
			});

			if (!ok) throw new Error(message);

			setCoupon({ DiscountAmount: data.DiscountAmount, couponName });
		},
		onSuccess: () => toast.success("Cupom aplicado!"),
		onError: ({ message }) => toast.error(`Cupom indisponível: ${message}`),
	});
};

export { useApplyCoupon };
