"use client";
import { Spinner } from "@/components/special/spinner";
import { TimerCoupon } from "@/components/timer/timer-coupon-display";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFetchCart } from "@/hooks/handle-fetch-cart";
import { usePayment } from "@/hooks/handle-payment";
import { useAddCoupon } from "@/hooks/mutation/handle-set-coupon";
import { useCoupon } from "@/store/coupon-store";
import { sendGTMEvent } from "@next/third-parties/google";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { memo } from "react";
import { toast } from "sonner";

interface PaymentCouponProps {
	renderInCheckout?: boolean;
}

const PaymentCoupon = memo(({ renderInCheckout = false }: PaymentCouponProps) => {
	const path = usePathname();
	const router = useRouter();
	const session = useSession();

	const { data } = useFetchCart();

	const { setCoupon, couponName, DiscountAmount, pauseTimer } = useCoupon();

	const { mutate } = usePayment();
	const { mutate: addCoupon, isPending } = useAddCoupon();

	const handleEvent = () =>
		sendGTMEvent({
			event: "begin_checkout",
			ecommerce: {
				currency: "BRL",
				value: data?.value.subtotal,
				items: data?.products.map((item) => ({
					item_id: item.ProductId,
					item_name: item.Name,
					price: item.SpecialPrice,
					quantity: 1,
				})),
			},
		});

	const handlePaymentFree = async () => {
		if (!data?.orderId) return;
		mutate({ type: "free", data: { OrderId: data.orderId } });
	};

	const handleSetCoupon = async () => {
		if (data && data?.products.length > 0)
			return addCoupon({ orderId: data.orderId, couponName });

		return toast.error("Não há produtos no carrinho.");
	};

	const handleNextStep = () => {
		if (data && data?.products.length > 0) {
			pauseTimer();
			handleEvent();
			return router.push("/checkout");
		}
		if (session.status === "unauthenticated") {
			return toast.error("Faça login para continuar a compra!");
		}
		return toast.error("Não há produtos no carrinho.");
	};

	const shouldRender = path === "/carrinho" || (renderInCheckout && path === "/checkout");

	if (shouldRender)
		return (
			<div className="col gap-4">
				<Input
					className="placeholder:text-gray-400 focus:outline-1 focus:ring-1"
					placeholder="cupom"
					value={couponName}
					onChange={(e) =>
						setCoupon({ DiscountAmount, couponName: e.target.value })
					}
				/>
				<TimerCoupon />
				<Button
					variant={"outline"}
					type="button"
					className="w-full border-accent-primary text-accent-primary hover:text-accent-primary"
					onClick={handleSetCoupon}
					disabled={!couponName || isPending}
				>
					{isPending && <Spinner />}
					Inserir cupom
				</Button>
				{data && data.value.subtotal <= 0 && data.products.length >= 1 && (
					<Button
						variant={"mc"}
						onClick={handlePaymentFree}
						disabled={isPending}
					>
						Finalizar compra
					</Button>
				)}
				{path === "/carrinho" && data && data.value.subtotal > 0 && (
					<Button
						className="w-full bg-accent-primary hover:bg-accent-primary/85"
						onClick={handleNextStep}
						disabled={isPending}
					>
						Prosseguir com a compra
					</Button>
				)}
			</div>
		);
	return null;
});

export { PaymentCoupon };
