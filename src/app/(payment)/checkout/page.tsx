"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { BarcodeIcon, CreditCardIcon } from "@phosphor-icons/react/dist/ssr";
import { useForm } from "react-hook-form";
import { CheckoutProductCard } from "@/components/checkout/checkout-product-card";
import { TypeSelector } from "@/components/checkout/checkout-type-selector";
import { CouponSurprise } from "@/components/coupon/coupon-surprise";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { PaymentCoupon } from "@/components/payment/payment-coupon";
import { PaymentCard } from "@/components/payment/payment-card";
import { Spinner } from "@/components/special/spinner";
import { Form } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetchCart } from "@/hooks/handle-fetch-cart";
import { usePayment } from "@/hooks/handle-payment";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/validation/checkout-validation";
import { useCoupon } from "@/store/coupon-store";

export default function UnifiedCheckoutPage() {
	const { data: res, isLoading } = useFetchCart();
	const { mutate: handlePayment } = usePayment();
	const { couponName } = useCoupon();

	const form = useForm<TCheckoutSchema>({
		resolver: zodResolver(checkoutSchema),
		defaultValues: {
			Number: "",
			CVV: "",
			CPF: "",
			expireDate: "",
			qtyInstallment: "",
			HolderName: "",
			paymentMethod: "card",
			cardType: "credit",
		} as TCheckoutSchema,
	});

	const finalizeCheckout = async (data: TCheckoutSchema) => {
		if (!res?.products || !res?.orderId) return;

		return handlePayment({
			type: data.paymentMethod,
			data: {
				AddressId: data.paymentMethod === "card" ? data.AddressId : null,
				Card: data.paymentMethod === "card" ? { ...data } : null,
				OrderId: res.orderId,
				couponName,
			},
		});
	};

	if (!res && isLoading) {
		return (
			<div className="col gap-4">
				<Skeleton className="h-38 w-full" />
				<Skeleton className="h-38 w-full" />
				<Skeleton className="h-38 w-full" />
			</div>
		);
	}

	if (!res?.products || !res?.orderId) return null;

	return (
		<div className="col gap-8 text-primary">
			{res.products.length > 0 && <CouponSurprise />}

			<section className="col gap-4">
				<h2 className="font-semibold text-xl">Seu carrinho</h2>
				{res.products.length <= 0 && "Não há itens em seu carrinho."}

				{isLoading && <Skeleton className="h-38 w-full" />}

				{!isLoading &&
					res.products.map((product) => (
						<CheckoutProductCard
							product={product}
							key={product.SKU}
						/>
					))}
			</section>

			<section className="col gap-4">
				<h2 className="font-semibold text-xl">Pagamento</h2>
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit(finalizeCheckout)}
						id="checkout-form"
						name="checkout-form"
						className="col"
					>
						<div className="flex flex-wrap gap-5">
							<TypeSelector
								register={form.register}
								value="card"
								defaultChecked
								label="Cartão"
								name="paymentMethod"
								Icon={CreditCardIcon}
							/>

							{false && (
								<TypeSelector
									register={form.register}
									value="billet"
									label="Boleto"
									name="paymentMethod"
									Icon={BarcodeIcon}
								/>
							)}

							<TypeSelector
								register={form.register}
								value="pix"
								label="PIX"
								name="paymentMethod"
								img={{ name: "Icone pix", src: "/icons/pix.svg" }}
							/>
						</div>
						{form.watch("paymentMethod") === "pix" && (
							<div className="mt-4 w-full rounded-lg border border-red-500/60 bg-accent-primary/20 p-2 font-poppins md:mt-10 md:w-max">
								<p className="break-words text-sm leading-snug">
									Clique em{" "}
									<i className="animate-pulse font-bold text-accent-primary">
										Finalizar Compra
									</i>{" "}
									para gerar seu pedido e o código PIX
								</p>
							</div>
						)}

						<div className="mt-4 md:hidden">
							<PaymentCoupon renderInCheckout />
							<div className="mt-4">
								<PaymentCard showOnMobile />
							</div>
						</div>

						<CreditCardFieldsWrapper form={form} />
						{false && <BilletAddressWrapper form={form} />}
					</form>
				</Form>
			</section>

			{isLoading && (
				<div className="flex justify-center py-6">
					<Spinner />
				</div>
			)}
		</div>
	);
}
