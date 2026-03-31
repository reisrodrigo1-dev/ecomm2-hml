"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { InputCheckboxCustom } from "@/components/form/input/input-checkbox-custom";
import { InputFormCustom } from "@/components/form/input/input-form-custom";
import { Spinner } from "@/components/special/spinner";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { toastData } from "@/constants/toast-data";
import { useRegisterAddress } from "@/hooks/mutation/handle-register-address";
import { useAddressDetails } from "@/hooks/query/handle-address-details";
import { formatCEP } from "@/lib/formatters";
import { translateApiError } from "@/lib/translate-api-error";
import {
	type TRegisterAddressValidation,
	registerAddressValidation,
} from "@/lib/validation/register-address-validation";
import {
	getAddressDetails,
	registerNewAddress,
} from "@/services/service-address";
import { useModal } from "@/store/modal-store";

const AddressForm = () => {
	const form = useForm<TRegisterAddressValidation>({
		resolver: zodResolver(registerAddressValidation),
		defaultValues: {
			postalCode: "",
			state: "",
			city: "",
			number: "",
			complement: "",
			name: "",
			district: "",
			street: "",
			isMainAddress: false,
		},
	});

	const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const formatted = formatCEP(e.target.value);
		form.setValue("postalCode", formatted);
	};

	const postalCode = form.watch("postalCode").replace(/\D/g, "");

	const {
		data: addressDetails,
		isSuccess,
		isLoading,
	} = useAddressDetails({ form, postalCode });

	const { mutate: registerAddress, isPending } = useRegisterAddress();

	const handleSubmit = async (data: TRegisterAddressValidation) => {
		if (!addressDetails || !isSuccess)
			return toast.error(toastData.generic.error);

		registerAddress({ data, addressDetails });
	};

	return (
		<Form {...form}>
			<form
				name="address-form"
				id="address-form"
				onSubmit={form.handleSubmit(handleSubmit)}
				className="grid grid-cols-5 gap-3"
			>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					placeholder="Nome do destinatário"
					className="col-span-3"
					name="name"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="postalCode"
					placeholder="CEP"
					className="col-span-2"
					onChange={handleCepChange}
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="street"
					placeholder="Endereço"
					disabled={isLoading}
					className="col-span-3"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="number"
					placeholder="Número"
					disabled={isLoading}
					className="col-span-1"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="complement"
					placeholder="complement"
					disabled={isLoading}
					className="col-span-1"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="district"
					placeholder="Bairro"
					disabled={isLoading}
					className="col-span-2"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="city"
					placeholder="Cidade"
					disabled
					className="col-span-2"
				/>
				<InputFormCustom<TRegisterAddressValidation>
					control={form.control}
					name="state"
					placeholder="UF"
					disabled
				/>
				<InputCheckboxCustom<TRegisterAddressValidation>
					control={form.control}
					name="isMainAddress"
					type="checkbox"
					label="Usar como endereço principal"
					className="col-span-4"
				/>

				<Button
					form="address-form"
					variant={"mc"}
					className="col-span-1"
					type="submit"
					disabled={isPending || isLoading}
				>
					{isPending && <Spinner />}
					{!isPending && "Salvar"}
				</Button>
			</form>
		</Form>
	);
};

export { AddressForm };
