import { useQuery } from "@tanstack/react-query";
import type { UseFormReturn } from "react-hook-form";
import { toast } from "sonner";
import type { TRegisterAddressValidation } from "@/lib/validation/register-address-validation";
import { getAddressDetails } from "@/services/service-address";

interface AddressDetailsInterface {
	postalCode: string;
	form: UseFormReturn<TRegisterAddressValidation>;
}

const useAddressDetails = ({ postalCode, form }: AddressDetailsInterface) =>
	useQuery({
		queryKey: ["get-address-details", postalCode],
		queryFn: async () => {
			if (postalCode.length === 8) {
				const { data, ok, message } = await getAddressDetails(postalCode);

				if (!ok) {
					toast.error(message);
					return;
				}

				form.setValue("city", data.City.Name);
				form.setValue("state", data.State.ShortName);
				form.setValue("district", data.bairro);
				form.setValue("street", data.logradouro);
				return data;
			}
			return null;
		},
		enabled: postalCode.length === 8, // Só executa quando o CEP estiver completo
		retry: false, // Não repete a requisição em caso de erro
		staleTime: 60000, // Cache de 1 minuto para CEPs já consultados
	});

export { useAddressDetails };
