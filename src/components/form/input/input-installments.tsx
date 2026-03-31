"use client";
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
import { useInstallments } from "@/hooks/query/handle-installments";
import { priceBr } from "@/lib/utils";
import type { TCheckoutSchema } from "@/lib/validation/checkout-validation";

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
	const { isError, isLoading, data, error } = useInstallments(addressId);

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
