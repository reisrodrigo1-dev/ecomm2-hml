"use client";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import type { Control, Path } from "react-hook-form";
import { Spinner } from "@/components/special/spinner";
import { FormField, FormItem } from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { API_URL } from "@/env/server";
import { priceBr } from "@/lib/utils";
import type { TCheckoutSchema } from "@/lib/validation/checkout-validation";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";

interface InputInstallmentsProps {
	control: Control<TCheckoutSchema>;
	name: Path<TCheckoutSchema>;
	addressId: string;
	label?: string;
	placeholder?: string;
	className?: string;
}

const InputInstallments = ({
	control,
	name,
	className,
	addressId,
}: InputInstallmentsProps) => {
	const { data: session } = useSession();
	const { couponName } = useCoupon();
	const { orderId } = useCart();

	const { data, isLoading, isError, error } = useQuery<InstallmentFetch[]>({
		queryKey: ["installments", addressId],
		queryFn: async () => {
			const encoded = encodeURIComponent(couponName);

			const res = await fetch(
				`${API_URL}/BIPEStore/ListInstallments?OrderId=${orderId}&Coupon=${encoded}&PaymentOperatorId=9&PaymentMethodId=2&StudentAddressId=${addressId}`,
				{
					headers: {
						Authorization: `Bearer ${session?.user.Token}`,
						"Content-Type": "application/json",
					},
				},
			);

			return await res.json();
		},
		enabled: !!addressId,
	});

	return (
		<FormField
			control={control}
			name={name}
			disabled={!addressId}
			render={({ field }) => (
				<FormItem className={className}>
					<Select onValueChange={field.onChange}>
						<SelectTrigger disabled={!addressId || isError}>
							{!addressId && (
								<SelectValue
									placeholder={"Selecione o endereço para ver as parcelas."}
								/>
							)}
							{addressId && (
								<SelectValue placeholder={"Selecione o numero de parcelas."} />
							)}
						</SelectTrigger>
						<SelectContent>
							{isLoading && <Spinner />}
							{data?.map((item) => (
								<SelectItem
									value={item.Number.toString()}
									key={item.Number}
								>
									{item.Number} x de {priceBr(item.Total)}
								</SelectItem>
							))}
						</SelectContent>

						{isError && <p className="text-red-700 text-xl">{error.message}</p>}
					</Select>
				</FormItem>
			)}
		/>
	);
};

export { InputInstallments, type InputInstallmentsProps };
