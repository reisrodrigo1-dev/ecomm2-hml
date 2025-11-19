"use client";
import { Spinner } from "@/components/special/spinner";
import { FormField, FormItem } from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useCartData } from "@/hooks/handle-fetch-cart";
import type { TCheckoutSchema } from "@/lib/checkout-validation";
import { priceBr } from "@/lib/utils";
import { getAddressId } from "@/services/service-address";
import { getInstallments } from "@/services/service-cart";
import { useCoupon } from "@/store/coupon-store";
import { useQuery } from "@tanstack/react-query";
import type { Control, Path } from "react-hook-form";

interface InputInstallmentsProps {
	control: Control<TCheckoutSchema>;
	name: Path<TCheckoutSchema>;
	label?: string;
	placeholder?: string;
	className?: string;
}

const InputInstallments = ({
	control,
	name,
	className,
}: InputInstallmentsProps) => {
	const { orderId } = useCartData();
	const { couponName } = useCoupon();

	const { data: addressId } = useQuery({
		queryKey: ["get-address"],
		queryFn: () => getAddressId(),
	});

	const { data, isLoading } = useQuery({
		queryKey: ["installments"],
		queryFn: async () => {
			const res = await getInstallments({
				// biome-ignore lint/style/noNonNullAssertion: <explanation>
				orderId: orderId!,
				coupon: couponName,
			});
			if (!res.ok) throw new Error(res.message);
			return res.data;
		},
	});

	return (
		<FormField
			control={control}
			name={name}
			disabled={!addressId}
			render={({ field }) => (
				<FormItem className={className}>
					<Select onValueChange={field.onChange}>
						<SelectTrigger disabled={!addressId}>
							<SelectValue placeholder={"Selecione o numero de parcelas."} />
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
					</Select>
				</FormItem>
			)}
		/>
	);
};

export { InputInstallments, type InputInstallmentsProps };
