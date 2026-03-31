import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { toastData } from "@/constants/toast-data";
import { useAddressId } from "@/hooks/handle-get-address";
import type { TRegisterAddressValidation } from "@/lib/validation/register-address-validation";
import { registerNewAddress } from "@/services/service-address";
import { useModal } from "@/store/modal-store";

const useRegisterAddress = () => {
	const { handleAddressModalOpen } = useModal();
	const { refetch } = useAddressId();
	const { refresh } = useRouter();

	return useMutation({
		mutationKey: ["save-address"],
		mutationFn: ({
			data,
			addressDetails,
		}: {
			data: TRegisterAddressValidation;
			addressDetails: Pick<Address, "CityId" | "StateId">;
		}) =>
			registerNewAddress({
				...data,
				city: String(addressDetails.CityId),
				state: String(addressDetails.StateId),
			}),

		onSuccess: () => {
			toast.success(toastData.address.success);
			handleAddressModalOpen();
			refetch();
			refresh();
		},

		onError: (e) => toast.error(e.message),
	});
};

export { useRegisterAddress };
