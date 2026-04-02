"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { BarcodeIcon, CreditCardIcon } from "@phosphor-icons/react/dist/ssr";
import { useForm } from "react-hook-form";
import { TypeSelector } from "@/components/checkout/checkout-type-selector";
import { BilletAddressWrapper } from "@/components/form/billet-address-wrapper";
import { CreditCardFieldsWrapper } from "@/components/form/credit-card-fields-wrapper";
import { Form } from "@/components/ui/form";
import { useFetchCart } from "@/hooks/handle-fetch-cart";
import { usePayment } from "@/hooks/handle-payment";
import {
	type TCheckoutSchema,
	checkoutSchema,
} from "@/lib/validation/checkout-validation";
import { useCoupon } from "@/store/coupon-store";

export default function CheckoutPage() {
	const { data: res } = useFetchCart();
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

	// const pixSelected = form.watch("paymentMethod") === "pix";

	// useEffect(() => {
	// 	if (pixSelected) handlePixDiscount();

	// 	if (pixState) handlePixDiscount();
	// }, [handlePixDiscount, pixSelected, pixState]);

	if (!res?.products || !res?.orderId) return null;

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(finalizeCheckout)}
				id="checkout-form"
				name="checkout-form"
				className="col"
			>
				<div className="flex gap-5">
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
					<div className="mt-4 w-full rounded-lg border border-red-500/60 bg-accent-primary/20 p-2 font-poppins md:mt-20 md:w-max">
						<p className="break-words text-sm leading-snug">
							Clique em{" "}
							<i className="animate-pulse font-bold text-accent-primary">
								Finalizar Compra
							</i>{" "}
							para gerar seu pedido e o código PIX
						</p>
					</div>
				)}
				<CreditCardFieldsWrapper form={form} />
				{false && <BilletAddressWrapper form={form} />}
			</form>
		</Form>
	);
}
